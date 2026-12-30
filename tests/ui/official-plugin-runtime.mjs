import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { authenticateWeb, redactWebAuth } from '../../integration/web-auth.mjs';
import { checkHost } from '../../integration/check-host.mjs';
import { execFile } from 'node:child_process';
import { access, cp, lstat, mkdir, readFile, realpath, symlink } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { basename, dirname, relative, resolve, sep } from 'node:path';

/** Agent Mode exposes its callable bindings inside the active tools:sdk prompt section. */
export function activeToolSdk(request) {
  // DSH can retain the original system prompt and append a newer SDK projection.
  const prompt = request.messages.findLast(message => message.role === 'system' && message.source?.kind === 'system-prompt'
    && message.source.sections.some(section => section.name === 'tools:sdk'));
  const sdk = prompt?.source.sections.find(section => section.name === 'tools:sdk' && section.state === 'active');
  return sdk ? prompt.content[sdk.contentIndex].text : '';
}

/** Verify both launcher and SDK packages belong to the same actual npm installation. */
export async function officialSdkNamespace(installation) {
  const manifest = await realpath(installation.manifest);
  const namespace = await realpath(dirname(dirname(manifest)));
  assert.equal(basename(namespace), '@deepseek-ai', 'UI acceptance requires a real official npm installation, not a Harness source checkout');
  assert.equal(await realpath(resolve(namespace, 'dsh/package.json')), manifest);
  const packages = {};
  for (const name of ['cordis', 'dsh-agent', 'dsh-llm', 'dsh-tools', 'dsh-client-ui-conversation']) {
    const path = await realpath(resolve(namespace, name));
    const inside = relative(namespace, path);
    assert.ok(inside && inside !== '..' && !inside.startsWith(`..${sep}`), `Official SDK ${name} must not resolve to a patched checkout`);
    const metadata = JSON.parse(await readFile(resolve(path, 'package.json'), 'utf8'));
    assert.equal(metadata.name, `@deepseek-ai/${name}`);
    packages[name] = { path, version: metadata.version };
  }
  return { namespace, packages };
}

/** Link official peers alone; never attach the checkout's entire node_modules. */
export async function prepareOfficialRuntimeDependencies(packageDirectory, root, installation, { production = true } = {}) {
  const sdk = await officialSdkNamespace(installation);
  const source = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const pkg = production ? JSON.parse(await readFile(resolve(packageDirectory, 'package.json'), 'utf8')) : source;
  if (production) {
    // The profile executes the extracted manifest. Never mask stale archive metadata with the checkout's dependencies.
    for (const field of ['name', 'version', 'engines', 'dsh', 'peerDependencies', 'dependencies']) {
      assert.deepEqual(pkg[field], source[field], `Installed plugin ${field} must match the build under test`);
    }
    const { interfaces } = await checkHost(installation.manifest);
    assert.deepEqual(pkg.dsh.client.inject.toSorted(), Object.keys(interfaces).sort(), 'Host preflight must cover every injected client package');
  }
  for (const [name, version] of Object.entries(pkg.peerDependencies)) {
    const path = await realpath(resolve(sdk.namespace, name.slice('@deepseek-ai/'.length), 'package.json'));
    assert.ok(path.startsWith(sdk.namespace + sep), `${name} must physically exist in the isolated official installation`);
    assert.equal(JSON.parse(await readFile(path, 'utf8')).version, version, `${name} must match the verified official version`);
  }
  const modules = resolve(packageDirectory, 'node_modules');
  const current = await lstat(modules).catch(error => error.code === 'ENOENT' ? undefined : Promise.reject(error));
  assert.ok(!current?.isSymbolicLink(), 'A temporary plugin must not share the checkout node_modules symlink');
  await mkdir(modules, { recursive: true });
  await symlink(sdk.namespace, resolve(modules, '@deepseek-ai'), 'junction');
  if (production) {
    for (const name of Object.keys(pkg.dependencies ?? {})) {
      assert.ok(!name.startsWith('@deepseek-ai/'), 'Harness peers must come from the official namespace');
      const target = await realpath(resolve(root, 'node_modules', name));
      await mkdir(dirname(resolve(modules, name)), { recursive: true });
      await symlink(target, resolve(modules, name), 'junction');
    }
  }
  const require = createRequire(resolve(packageDirectory, 'package.json'));
  for (const name of ['cordis', 'dsh-agent', 'dsh-llm', 'dsh-tools']) {
    const actual = await realpath(require.resolve(`@deepseek-ai/${name}`));
    const expected = await realpath(resolve(sdk.packages[name].path, 'lib/index.js'));
    assert.equal(actual, expected, `Plugin ${name} resolves to the exact official runtime`);
  }
  return sdk;
}

/** A source run copies its build into the profile; archive runs execute extracted bytes. */
export async function prepareOfficialPluginRuntime({ root, packageDirectory, installation, archive }) {
  await mkdir(packageDirectory, { recursive: true });
  if (archive) {
    await access(archive);
    await new Promise((done, reject) => execFile('tar', ['-xzf', archive, '-C', packageDirectory, '--strip-components=1'], error => error ? reject(error) : done()));
  } else {
    for (const name of ['lib', 'skills', 'package.json', 'cordis.patch.yml']) await cp(resolve(root, name), resolve(packageDirectory, name), { recursive: true });
  }
  assert.notEqual(await realpath(packageDirectory), await realpath(root), 'The temporary plugin must not execute through the source checkout');
  const sdk = await prepareOfficialRuntimeDependencies(packageDirectory, root, installation);
  return { packageDirectory, ...sdk };
}

/** Readiness includes the authenticated plugin route and its JSON response. */
export async function waitForWorkforceApi(child, base, readLog) {
  let cookie, status = 'waiting for the authentication URL';
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline && child.exitCode === null && child.signalCode === null) {
    if (!cookie) cookie = (await authenticateWeb(readLog(), base).catch(() => undefined))?.cookie;
    if (cookie) {
      const response = await fetch(base + '/digital-workers/api/state', {
        headers: { Cookie: cookie }, signal: AbortSignal.timeout(10_000),
      }).catch(() => undefined);
      if (response) {
        const json = response.headers.get('content-type')?.includes('application/json');
        if (response.ok && json) return cookie;
        status = `HTTP ${response.status} ${json ? (await response.json()).error ?? '' : response.headers.get('content-type')}`;
        if (response.status === 401) cookie = undefined;
      }
    }
    await delay(250);
  }
  throw Error(`Official plugin readiness failed (${status}): ${redactWebAuth(readLog())}`);
}
