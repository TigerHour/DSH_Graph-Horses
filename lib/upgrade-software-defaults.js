// src/tools/upgrade-software-defaults.ts
import { access, readFile as readFile2, unlink as unlink2, writeFile } from "node:fs/promises";
import { basename, resolve as resolve2 } from "node:path";
import { createHash as createHash4 } from "node:crypto";

// src/domain/conversation-session.ts
function isLegacyStandaloneRun(run) {
  return !run.parentRunId && !run.conversationWorkflow && !run.conversationEmployee && !run.workflow && !run.workTaskId;
}
function handoffSessionIds(runs) {
  const ids = /* @__PURE__ */ new Set();
  for (const run of runs) if (run.sessionId && isLegacyStandaloneRun(run)) ids.add(run.sessionId);
  return Array.from(ids);
}

// src/domain/errors.ts
var WorkforceError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "WorkforceError";
  }
  code;
};
function invariant(condition, message) {
  if (!condition) throw new WorkforceError("VALIDATION", message);
}
function textField(value, label, allowEmpty = false) {
  invariant(typeof value === "string" && (allowEmpty || value.trim().length > 0), `${label} \u5FC5\u987B\u4E3A${allowEmpty ? "" : "\u975E\u7A7A"}\u5B57\u7B26\u4E32`);
}

// src/domain/conversation-employee.ts
function mentionAliases(targets) {
  const names = targets.map((target) => target.name.replace(/\s+/g, "_"));
  const result = /* @__PURE__ */ new Map();
  const counts = /* @__PURE__ */ new Map();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  targets.forEach((target, index) => {
    const name = names[index];
    let alias = (counts.get(name) ?? 0) > 1 ? `${name}\xB7${target.kind === "employee" ? "\u5B9E\u4F8B" : "\u5C97\u4F4D"}-${target.id.slice(-6)}` : name;
    if (result.has(alias)) alias += `-${target.id}`;
    result.set(alias, target);
  });
  return result;
}
function temporaryEmployeeMentionAliases(state2, projectId) {
  return mentionAliases(knownTemporaryEmployeeTargets(state2, projectId, true));
}
function knownTemporaryEmployeeTargets(state2, projectId, availableOnly = false) {
  const standalone = state2.employees.filter((employee) => employee.projectId === projectId && !employee.teamInstanceId && !employee.managerId);
  const instantiated = new Set(standalone.map((employee) => employee.templateId));
  return [
    ...standalone.filter((employee) => !availableOnly || employee.status === "active").map((employee) => ({ kind: "employee", id: employee.id, name: employee.name, description: employee.modules.responsibilities.mission, version: employee.version })),
    ...state2.templates.filter((template) => !instantiated.has(template.id) && (!availableOnly || template.status === "ready")).map((template) => ({ kind: "template", id: template.id, name: template.name, description: template.modules.responsibilities.mission, version: template.version }))
  ];
}
function validateTemporaryEmployeeTurnKey(sessionId, turnKey) {
  textField(sessionId, "\u4E34\u65F6\u5458\u5DE5\u5BF9\u8BDD");
  textField(turnKey, "\u4E34\u65F6\u5458\u5DE5\u539F\u751F\u8F6E\u6B21");
  const sequence = turnKey.startsWith(`${sessionId}:`) ? turnKey.slice(sessionId.length + 1) : "";
  invariant(/^(0|[1-9]\d*)$/.test(sequence) && Number.isSafeInteger(Number(sequence)), "\u4E34\u65F6\u5458\u5DE5\u539F\u751F\u8F6E\u6B21\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5BF9\u8BDD");
}
function admitTemporaryConversationEmployee(state2, input, createEmployee) {
  textField(input.projectId, "\u9879\u76EE ID");
  validateTemporaryEmployeeTurnKey(input.sessionId, input.turnKey);
  invariant(state2.projects.some((project) => project.id === input.projectId), "\u9879\u76EE\u4E0D\u5B58\u5728");
  invariant(input.employeeId === void 0 !== (input.templateId === void 0), "\u8BF7\u9009\u62E9\u4E00\u4E2A\u5458\u5DE5\u5B9E\u4F8B\u6216\u81EA\u7531\u804C\u4E1A\u4EBA");
  invariant(Number.isSafeInteger(input.expectedTargetVersion) && input.expectedTargetVersion > 0, "\u8BF7\u9009\u62E9\u5F53\u524D\u4E34\u65F6\u5458\u5DE5\u7248\u672C");
  invariant(!state2.conversationEmployees?.some((binding) => binding.sessionId === input.sessionId && binding.projectId !== input.projectId), "\u5BF9\u8BDD\u5C5E\u4E8E\u5176\u4ED6\u9879\u76EE");
  let employee;
  if (input.employeeId !== void 0) {
    textField(input.employeeId, "\u5458\u5DE5 ID");
    employee = state2.employees.find((entry) => entry.id === input.employeeId && entry.projectId === input.projectId && !entry.teamInstanceId && !entry.managerId);
    invariant(employee, "\u4E34\u65F6\u8C03\u7528\u53EA\u80FD\u9009\u62E9\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u72EC\u7ACB\u5458\u5DE5");
    if (employee.version !== input.expectedTargetVersion) throw new WorkforceError("CONFLICT", "\u4E34\u65F6\u5458\u5DE5\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
  } else {
    textField(input.templateId, "\u81EA\u7531\u804C\u4E1A\u4EBA ID");
    const template = state2.templates.find((entry) => entry.id === input.templateId);
    invariant(template?.status === "ready", "\u8BF7\u5148\u5B8C\u5584\u5E76\u542F\u7528\u81EA\u7531\u804C\u4E1A\u4EBA");
    if (template.version !== input.expectedTargetVersion) throw new WorkforceError("CONFLICT", "\u81EA\u7531\u804C\u4E1A\u4EBA\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
    const candidates = state2.employees.filter((entry) => entry.projectId === input.projectId && entry.templateId === template.id && !entry.teamInstanceId && !entry.managerId);
    employee = candidates.find((entry) => entry.status === "active") ?? candidates[0];
    invariant(!employee || employee.status === "active", "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528");
    if (!employee && createEmployee) employee = createEmployee({ projectId: input.projectId, templateId: template.id });
  }
  if (!employee) return void 0;
  invariant(employee.status === "active", "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528");
  return {
    projectId: input.projectId,
    sessionId: input.sessionId,
    revision: state2.revision,
    conversationEmployee: resolveConversationEmployee(state2, input.projectId, input.sessionId).conversationEmployee,
    employee: structuredClone(employee),
    temporaryEmployee: {
      sessionId: input.sessionId,
      mode: "execute",
      invocation: "temporary",
      turnKey: input.turnKey,
      employeeId: employee.id,
      employeeVersion: employee.version
    }
  };
}
function resolveConversationEmployee(state2, projectId, sessionId) {
  const binding = state2.conversationEmployees?.find((entry) => entry.sessionId === sessionId && entry.projectId === projectId);
  const base = { sessionId, projectId, revision: state2.revision, conversationEmployee: binding ? structuredClone(binding) : null };
  if (!binding) return base;
  const employee = state2.employees.find((entry) => entry.projectId === projectId && entry.id === binding.employeeId);
  const unavailableReason = !employee ? "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u9000\u51FA\u5E38\u9A7B\u540E\u91CD\u65B0\u9009\u62E9" : employee.status !== "active" ? "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u542F\u7528\u5458\u5DE5\u6216\u9000\u51FA\u5E38\u9A7B" : employee.teamInstanceId || employee.managerId ? "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u52A0\u5165\u9879\u76EE\u56E2\u961F\uFF0C\u8BF7\u9000\u51FA\u5E38\u9A7B\u540E\u91CD\u65B0\u9009\u62E9\u72EC\u7ACB\u5458\u5DE5" : void 0;
  return { ...base, ...employee ? { employee: structuredClone(employee) } : {}, ...unavailableReason ? { unavailableReason } : {} };
}
function requireBindingVersion(state2, input, options2) {
  textField(input.projectId, "\u9879\u76EE ID");
  textField(input.sessionId, "\u5BF9\u8BDD ID");
  invariant(state2.projects.some((project) => project.id === input.projectId), "\u9879\u76EE\u4E0D\u5B58\u5728");
  invariant(Number.isSafeInteger(options2.expectedRevision) && options2.expectedRevision >= 0, "\u8BF7\u9009\u62E9\u5F53\u524D\u5DE5\u4F5C\u533A\u7248\u672C");
  invariant(Number.isSafeInteger(options2.expectedVersion) && options2.expectedVersion >= 0, "\u8BF7\u9009\u62E9\u5F53\u524D\u5E38\u9A7B\u5458\u5DE5\u7248\u672C");
  invariant(!state2.conversationEmployees?.some((entry) => entry.sessionId === input.sessionId && entry.projectId !== input.projectId), "\u5BF9\u8BDD\u5C5E\u4E8E\u5176\u4ED6\u9879\u76EE");
  const binding = state2.conversationEmployees?.find((entry) => entry.sessionId === input.sessionId);
  if (options2.expectedVersion !== (binding?.version ?? 0)) throw new WorkforceError("CONFLICT", "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
  invariant(!state2.runs.some((run) => run.conversationEmployee?.sessionId === input.sessionId && ["queued", "running", "blocked"].includes(run.status)), "\u5F53\u524D\u5BF9\u8BDD\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7B49\u5F85\u672C\u8F6E\u7ED3\u675F\u518D\u5207\u6362\u5E38\u9A7B\u5458\u5DE5");
  return binding;
}
function selectConversationEmployee(state2, input, options2, createEmployee) {
  const previous = requireBindingVersion(state2, input, options2);
  invariant(input.mode === "consult" || input.mode === "execute", "\u5E38\u9A7B\u5458\u5DE5\u6A21\u5F0F\u65E0\u6548");
  invariant(input.employeeId === void 0 !== (input.templateId === void 0), "\u8BF7\u9009\u62E9\u4E00\u4E2A\u5458\u5DE5\u5B9E\u4F8B\u6216\u81EA\u7531\u804C\u4E1A\u4EBA");
  let employee;
  if (input.employeeId !== void 0) {
    textField(input.employeeId, "\u5458\u5DE5 ID");
    const selected = state2.employees.find((entry) => entry.id === input.employeeId && entry.projectId === input.projectId);
    invariant(selected && !selected.teamInstanceId && !selected.managerId, "\u5E38\u9A7B\u5BF9\u8BDD\u53EA\u80FD\u9009\u62E9\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u72EC\u7ACB\u5458\u5DE5");
    invariant(selected.status === "active", "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528");
    employee = selected;
  } else {
    textField(input.templateId, "\u81EA\u7531\u804C\u4E1A\u4EBA ID");
    const template = state2.templates.find((entry) => entry.id === input.templateId);
    invariant(template?.status === "ready", "\u8BF7\u5148\u5B8C\u5584\u5E76\u542F\u7528\u81EA\u7531\u804C\u4E1A\u4EBA");
    const candidates = state2.employees.filter((entry) => entry.projectId === input.projectId && entry.templateId === template.id && !entry.teamInstanceId && !entry.managerId);
    const selected = candidates.find((entry) => entry.status === "active") ?? candidates[0];
    invariant(!selected || selected.status === "active", "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528");
    employee = selected ?? createEmployee({ projectId: input.projectId, templateId: template.id });
  }
  const at = (/* @__PURE__ */ new Date()).toISOString();
  const binding = {
    projectId: input.projectId,
    sessionId: input.sessionId,
    employeeId: employee.id,
    mode: input.mode,
    version: (previous?.version ?? 0) + 1,
    createdAt: previous?.createdAt ?? at,
    updatedAt: at
  };
  const bindings = state2.conversationEmployees ??= [];
  if (previous) bindings[bindings.indexOf(previous)] = binding;
  else bindings.push(binding);
  return resolveConversationEmployee(state2, input.projectId, input.sessionId);
}
function clearConversationEmployee(state2, input, options2) {
  requireBindingVersion(state2, input, options2);
  if (state2.conversationEmployees) state2.conversationEmployees = state2.conversationEmployees.filter((entry) => entry.sessionId !== input.sessionId);
  return resolveConversationEmployee(state2, input.projectId, input.sessionId);
}
function validateConversationEmployees(state2) {
  if (state2.conversationEmployees !== void 0) {
    invariant(Array.isArray(state2.conversationEmployees), "\u5E38\u9A7B\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u6570\u7EC4");
    const sessions = /* @__PURE__ */ new Set();
    for (const binding of state2.conversationEmployees) {
      invariant(binding && typeof binding === "object" && !Array.isArray(binding), "\u5E38\u9A7B\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      for (const field of ["projectId", "sessionId", "employeeId"]) textField(binding[field], `\u5E38\u9A7B\u5458\u5DE5 ${field}`);
      invariant(!sessions.has(binding.sessionId), "\u5E38\u9A7B\u5458\u5DE5\u5BF9\u8BDD\u91CD\u590D");
      sessions.add(binding.sessionId);
      invariant(state2.projects.some((project) => project.id === binding.projectId), "\u5E38\u9A7B\u5458\u5DE5\u9879\u76EE\u4E0D\u5B58\u5728");
      invariant(state2.employees.some((employee) => employee.id === binding.employeeId && employee.projectId === binding.projectId), "\u5E38\u9A7B\u5458\u5DE5\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
      invariant(binding.mode === "consult" || binding.mode === "execute", "\u5E38\u9A7B\u5458\u5DE5\u6A21\u5F0F\u65E0\u6548");
      invariant(Number.isSafeInteger(binding.version) && binding.version > 0, "\u5E38\u9A7B\u5458\u5DE5\u7248\u672C\u65E0\u6548");
      for (const field of ["createdAt", "updatedAt"]) invariant(typeof binding[field] === "string" && Number.isFinite(Date.parse(binding[field])), "\u5E38\u9A7B\u5458\u5DE5\u65F6\u95F4\u65E0\u6548");
    }
  }
  for (const run of state2.runs) if (run.conversationEmployee !== void 0) {
    const link = run.conversationEmployee;
    invariant(link && typeof link === "object" && !Array.isArray(link), "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u8BB0\u5F55\u65E0\u6548");
    textField(link.sessionId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u5BF9\u8BDD");
    invariant(link.mode === "consult" || link.mode === "execute", "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u6A21\u5F0F\u65E0\u6548");
    if (link.invocation === "temporary") {
      validateTemporaryEmployeeTurnKey(link.sessionId, link.turnKey);
      invariant(link.mode === "execute" && Number.isSafeInteger(link.employeeVersion) && link.employeeVersion > 0, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u7248\u672C\u6216\u6A21\u5F0F\u65E0\u6548");
      invariant(run.employeeSnapshot.version === link.employeeVersion, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u5FEB\u7167\u7248\u672C\u4E0D\u4E00\u81F4");
      invariant(!run.parentRunId, "\u4E34\u65F6\u5458\u5DE5\u5DE5\u4F5C\u5FC5\u987B\u7531\u539F\u751F\u5BF9\u8BDD\u53D1\u8D77");
    } else {
      invariant(link.invocation === void 0 || link.invocation === "resident", "\u5458\u5DE5\u5DE5\u4F5C\u8C03\u7528\u65B9\u5F0F\u65E0\u6548");
      invariant(Number.isSafeInteger(link.bindingVersion) && link.bindingVersion > 0, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u7ED1\u5B9A\u7248\u672C\u65E0\u6548");
    }
    invariant(!run.conversationWorkflow && !run.workflow && !run.workTaskId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u4E0D\u80FD\u6DF7\u7528\u5DE5\u4F5C\u6D41\u6216\u4EFB\u52A1");
    invariant(run.sessionId === void 0 || run.sessionId === link.sessionId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u5BF9\u8BDD\u4E0D\u4E00\u81F4");
  }
}

// src/domain/mention-roster.ts
function employeeAliases(employees) {
  const names = employees.map((row) => row.name.replace(/\s+/g, "_"));
  const counts = /* @__PURE__ */ new Map();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  const result = /* @__PURE__ */ new Map();
  employees.forEach((employee, i) => {
    const name = names[i];
    let alias = (counts.get(name) ?? 0) > 1 ? `${name}\xB7${employee.id.slice(-6)}` : name;
    while (result.has(alias)) alias += `-${employee.id}`;
    result.set(alias, employee);
  });
  return result;
}
function mentionRoster(state2, projectId, standaloneOnly) {
  const active = state2.employees.filter((row) => row.projectId === projectId && row.status === "active");
  if (standaloneOnly) {
    const templates = new Map(active.map((e) => [e.id, e.templateName]));
    return Array.from(temporaryEmployeeMentionAliases(state2, projectId), ([alias, row]) => ({
      alias,
      projectId,
      standaloneOnly,
      id: row.id,
      kind: row.kind,
      name: row.name,
      description: row.description,
      templateName: row.kind === "employee" ? templates.get(row.id) ?? row.name : row.name,
      value: `${row.kind}:${row.id}`
    }));
  }
  return Array.from(employeeAliases(active), ([alias, row]) => ({
    alias,
    projectId,
    standaloneOnly,
    id: row.id,
    kind: "employee",
    name: row.name,
    value: row.id,
    templateName: row.templateName,
    description: row.modules.responsibilities.mission
  }));
}

// src/domain/store.ts
import { createHash as createHash2, randomUUID as randomUUID4 } from "node:crypto";
import { mkdir, open, readFile, realpath, rename, stat, unlink } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";

// skills/software-development-presets.json
var software_development_presets_default = {
  format: "workforce-role-skill-presets",
  version: 2,
  roles: [
    {
      role: "product",
      name: "\u4EA7\u54C1\u8D1F\u8D23\u4EBA",
      required: "requirements-acceptance",
      preferred: [
        {
          id: "grill-with-docs",
          useWhen: "\u9700\u6C42\u5B58\u5728\u5F71\u54CD\u8303\u56F4\u6216\u9A8C\u6536\u7684\u5173\u952E\u7591\u95EE\u65F6"
        },
        {
          id: "to-spec",
          useWhen: "\u628A\u5DF2\u786E\u5B9A\u9700\u6C42\u6574\u7406\u4E3A\u6B63\u5F0F\u89C4\u683C\u65F6"
        }
      ],
      reportsTo: null
    },
    {
      role: "architect",
      name: "\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08",
      required: "architecture-design",
      preferred: [
        {
          id: "architecture-analysis",
          useWhen: "\u68B3\u7406\u73B0\u72B6\u3001\u9886\u57DF\u8FB9\u754C\u4E0E\u98CE\u9669\u65F6"
        },
        {
          id: "to-tickets",
          useWhen: "\u628A\u5DF2\u786E\u8BA4\u65B9\u6848\u62C6\u4E3A\u5DE5\u4F5C\u5305\u53CA\u4F9D\u8D56\u65F6"
        },
        {
          id: "code-review",
          useWhen: "\u72EC\u7ACB\u5BA1\u67E5\u5B9E\u73B0\u3001\u63A5\u53E3\u3001\u6743\u9650\u3001\u517C\u5BB9\u53CA\u5931\u8D25\u6062\u590D\u65F6"
        },
        {
          id: "technical-review",
          useWhen: "\u5BA1\u67E5\u975E\u4EE3\u7801\u65B9\u6848\u6216\u5DF2\u6709\u4EA4\u4ED8\u8BC1\u636E\u65F6"
        },
        {
          id: "retro",
          useWhen: "\u9636\u6BB5\u5B8C\u6210\u540E\u6216\u91CD\u590D\u95EE\u9898\u9700\u8981\u6539\u8FDB\u5DE5\u7A0B\u65B9\u6CD5\u65F6"
        },
        {
          id: "worktree-cleanup",
          useWhen: "\u672C\u4EFB\u52A1\u521B\u5EFA\u4E34\u65F6\u5DE5\u4F5C\u6811\u65F6\u5148\u767B\u8BB0\uFF0C\u5408\u5E76\u9A8C\u8BC1\u540E\u5B8C\u6574\u6E05\u7406\u65F6"
        }
      ],
      reportsTo: "product"
    },
    {
      role: "designer",
      name: "UX/UI\u8BBE\u8BA1\u5E08",
      required: "ux-design-review",
      preferred: [
        {
          id: "frontend-ui-engineering",
          useWhen: "\u8BBE\u8BA1\u6216\u6838\u9A8C\u9875\u9762\u5E03\u5C40\u3001\u4EA4\u4E92\u72B6\u6001\u3001\u9002\u914D\u4E0E\u53EF\u8BBF\u95EE\u6027\u65F6"
        },
        {
          id: "design-system-guidance",
          useWhen: "\u65B0\u4EA7\u54C1\u6216\u660E\u786E\u8981\u6C42\u5EFA\u7ACB\u89C6\u89C9\u8BBE\u8BA1\u4F53\u7CFB\u65F6"
        }
      ],
      reportsTo: "product"
    },
    {
      role: "developer",
      name: "\u5F00\u53D1\u4EBA\u5458",
      required: "incremental-implementation",
      preferred: [
        {
          id: "test-driven-development",
          useWhen: "\u5B9E\u73B0\u91CD\u8981\u884C\u4E3A\u6216\u4FEE\u590D\u9700\u8981\u56DE\u5F52\u8BC1\u660E\u7684\u7F3A\u9677\u65F6"
        },
        {
          id: "debugging-and-error-recovery",
          useWhen: "\u51FA\u73B0\u9519\u8BEF\u3001\u6784\u5EFA\u5931\u8D25\u6216\u8FD0\u884C\u5F02\u5E38\u65F6"
        },
        {
          id: "pr",
          useWhen: "\u9700\u8981\u63D0\u4EA4\u53D8\u66F4\u7684PR\u8BF4\u660E\u7A3F\u65F6"
        },
        {
          id: "worktree-cleanup",
          useWhen: "\u521B\u5EFA\u672C\u4EFB\u52A1\u4E34\u65F6\u5DE5\u4F5C\u6811\u6216\u5408\u5E76\u9A8C\u8BC1\u540E\u6E05\u7406\u65F6"
        }
      ],
      reportsTo: "architect"
    },
    {
      role: "tester",
      name: "\u6D4B\u8BD5\u8D1F\u8D23\u4EBA",
      required: "quality-verification",
      preferred: [
        {
          id: "code-review",
          useWhen: "\u4EA4\u53C9\u5BA1\u67E5\u6D4B\u8BD5\u4EE3\u7801\u3001\u9700\u6C42\u8986\u76D6\u3001\u65AD\u8A00\u6709\u6548\u6027\u548C\u63A5\u53E3\u5951\u7EA6\u65F6"
        },
        {
          id: "webapp-testing",
          useWhen: "\u9A8C\u8BC1Web\u771F\u5B9E\u754C\u9762\u8DEF\u5F84\u3001\u72B6\u6001\u4E0E\u56DE\u5F52\u65F6"
        },
        {
          id: "worktree-cleanup",
          useWhen: "\u672C\u4EFB\u52A1\u6D4B\u8BD5\u4F7F\u7528\u4E34\u65F6\u5DE5\u4F5C\u6811\uFF0C\u5408\u5E76\u6838\u9A8C\u540E\u6E05\u7406\u65F6"
        }
      ],
      reportsTo: "product"
    },
    {
      role: "operator",
      name: "\u8FD0\u7EF4\u8D1F\u8D23\u4EBA",
      required: "release-readiness",
      preferred: [
        {
          id: "shipping-and-launch",
          useWhen: "\u51C6\u5907\u53D1\u5E03\u6750\u6599\u3001\u5B89\u88C5\u5347\u7EA7\u5378\u8F7D\u6216\u6267\u884C\u5DF2\u6388\u6743\u4E0A\u7EBF\u65F6"
        },
        {
          id: "ci-cd-and-automation",
          useWhen: "\u4FEE\u6539\u6216\u6838\u9A8C\u6784\u5EFA\u3001\u6D4B\u8BD5\u548C\u53D1\u5E03\u6D41\u6C34\u7EBF\u65F6"
        },
        {
          id: "worktree-cleanup",
          useWhen: "\u672C\u4EFB\u52A1\u53D1\u5E03\u5DE5\u4F5C\u6811\u5408\u5E76\u9A8C\u8BC1\u540E\u6E05\u7406\u65F6"
        }
      ],
      reportsTo: "product"
    }
  ]
};

// src/knowledge/software-knowledge.ts
var memoryConcepts = [
  ["evidence", "\u539F\u59CB\u8BC1\u636E", "\u80FD\u591F\u5B9A\u4F4D\u5230\u5177\u4F53\u6587\u4EF6\u3001\u8D44\u6599\u7248\u672C\u548C\u884C\u53F7\u7684\u89C2\u5BDF\u6216\u8BB0\u5F55\uFF1B\u53C2\u8003\u65B9\u6CD5\u4E0D\u80FD\u66FF\u4EE3\u9879\u76EE\u8BC1\u636E\u3002"],
  ["candidate", "\u5019\u9009\u7EFC\u5408", "\u7531\u8D44\u6599\u6574\u7406\u6216\u5206\u6790\u5F97\u5230\u3001\u5C1A\u672A\u7ECF\u8FC7\u4EBA\u5DE5\u786E\u8BA4\u7684\u89E3\u91CA\uFF0C\u5E94\u4FDD\u7559\u6765\u6E90\u3001\u4E0D\u786E\u5B9A\u6027\u4E0E\u9002\u7528\u6761\u4EF6\u3002"],
  ["review", "\u4EBA\u5DE5\u9A8C\u6536", "\u7528\u6237\u4F9D\u636E\u7EA6\u5B9A\u6807\u51C6\u68C0\u67E5\u771F\u5B9E\u4EA4\u4ED8\u53CA\u8BC1\u636E\uFF0C\u5E76\u51B3\u5B9A\u63A5\u53D7\u3001\u9000\u56DE\u6216\u4FDD\u7559\u5F85\u786E\u8BA4\u4E8B\u9879\u3002"],
  ["memory", "\u5DF2\u786E\u8BA4\u8BB0\u5FC6", "\u7ECF\u7528\u6237\u660E\u786E\u786E\u8BA4\u6216\u6709\u5DF2\u9A8C\u6536\u6210\u679C\u652F\u6301\u7684\u957F\u671F\u8BB0\u5F55\uFF0C\u4FDD\u7559\u6765\u6E90\u3001\u7248\u672C\u3001\u9002\u7528\u8303\u56F4\u53CA\u91CD\u65B0\u6838\u9A8C\u6761\u4EF6\u3002"]
];
var memoryRelations = [["candidate", "\u4F9D\u636E", "evidence"], ["review", "\u6838\u5BF9", "evidence"], ["memory", "\u7ECF\u8FC7", "review"], ["memory", "\u4FDD\u7559\u6765\u6E90", "evidence"]];
var references = [
  { role: "product", title: "\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u7684\u9700\u6C42\u4E0E\u9A8C\u6536\u77E5\u8BC6", concepts: [
    ["requirements", "\u7528\u6237\u9700\u6C42", "\u63CF\u8FF0\u7528\u6237\u76EE\u6807\u3001\u5F53\u524D\u95EE\u9898\u3001\u7EA6\u675F\u4E0E\u6210\u529F\u6761\u4EF6\uFF1B\u672A\u786E\u8BA4\u5047\u8BBE\u5355\u5217\uFF0C\u4E0D\u66FF\u7528\u6237\u51B3\u5B9A\u5173\u952E\u53D6\u820D\u3002"],
    ["scope", "\u8303\u56F4\u8FB9\u754C", "\u5B9A\u4E49\u672C\u6B21\u4EA4\u4ED8\u8986\u76D6\u7684\u9700\u6C42\u3001\u660E\u786E\u7684\u975E\u76EE\u6807\u548C\u4F9D\u8D56\uFF0C\u53D8\u66F4\u65F6\u6838\u5BF9\u6210\u672C\u4E0E\u5F71\u54CD\u3002"],
    ["criteria", "\u9A8C\u6536\u6807\u51C6", "\u4E3A\u9700\u6C42\u7ED9\u51FA\u53EF\u89C2\u5BDF\u3001\u53EF\u9A8C\u8BC1\u7684\u5B8C\u6210\u6761\u4EF6\uFF0C\u5305\u62EC\u6B63\u5E38\u3001\u5931\u8D25\u548C\u8FB9\u754C\u884C\u4E3A\u3002"],
    ["priority", "\u9700\u6C42\u4F18\u5148\u7EA7", "\u7ED3\u5408\u7528\u6237\u4EF7\u503C\u3001\u98CE\u9669\u3001\u4F9D\u8D56\u4E0E\u8D44\u6E90\u5B89\u6392\u5B9E\u65BD\u987A\u5E8F\uFF0C\u5173\u952E\u53D6\u820D\u7531\u7528\u6237\u786E\u8BA4\u3002"],
    ["coverage", "\u9700\u6C42\u8986\u76D6", "\u5C06\u9700\u6C42\u5173\u8054\u5230\u5B9E\u9645\u4EA4\u4ED8\u4E0E\u6D4B\u8BD5\u8BC1\u636E\uFF0C\u6807\u660E\u672A\u5B9E\u73B0\u3001\u672A\u9A8C\u8BC1\u53CA\u5269\u4F59\u98CE\u9669\u3002"]
  ], relations: [["requirements", "\u9650\u5B9A", "scope"], ["requirements", "\u5B9A\u4E49", "criteria"], ["priority", "\u6392\u5E8F", "requirements"], ["coverage", "\u8FFD\u6EAF", "requirements"], ["coverage", "\u5F15\u7528", "evidence"], ["review", "\u4F9D\u636E", "criteria"]] },
  { role: "architect", title: "\u6280\u672F\u8D1F\u8D23\u4EBA\u7684\u67B6\u6784\u4E0E\u5951\u7EA6\u77E5\u8BC6", concepts: [
    ["quality", "\u8D28\u91CF\u5C5E\u6027", "\u4ECE\u4E1A\u52A1\u76EE\u6807\u63D0\u53D6\u6027\u80FD\u3001\u53EF\u9760\u6027\u3001\u5B89\u5168\u3001\u53EF\u7EF4\u62A4\u6027\u7B49\u8D28\u91CF\u8981\u6C42\uFF0C\u5E76\u7ED9\u51FA\u5177\u4F53\u573A\u666F\u4E0E\u6D4B\u91CF\u6761\u4EF6\u3002"],
    ["boundary", "\u6A21\u5757\u8FB9\u754C", "\u6309\u804C\u8D23\u4E0E\u53D8\u5316\u539F\u56E0\u5212\u5206\u6A21\u5757\uFF0C\u660E\u786E\u6570\u636E\u5F52\u5C5E\u3001\u4F9D\u8D56\u65B9\u5411\u4E0E\u751F\u547D\u5468\u671F\u3002"],
    ["contract", "\u63A5\u53E3\u5951\u7EA6", "\u5B9A\u4E49\u8F93\u5165\u3001\u8F93\u51FA\u3001\u4E0D\u53D8\u91CF\u3001\u9519\u8BEF\u3001\u5E76\u53D1\u3001\u6743\u9650\u53CA\u517C\u5BB9\u8981\u6C42\uFF0C\u4F9B\u5B9E\u73B0\u548C\u9A8C\u8BC1\u5171\u540C\u6838\u5BF9\u3002"],
    ["decision", "\u67B6\u6784\u51B3\u7B56", "\u8BB0\u5F55\u73B0\u72B6\u8BC1\u636E\u3001\u5907\u9009\u65B9\u6848\u3001\u53D6\u820D\u3001\u9002\u7528\u6761\u4EF6\u53CA\u540E\u679C\uFF1B\u7ED3\u8BBA\u968F\u5173\u952E\u8BC1\u636E\u53D8\u5316\u91CD\u65B0\u8BC4\u4F30\u3002"],
    ["recovery", "\u6545\u969C\u6062\u590D", "\u9488\u5BF9\u8D85\u65F6\u3001\u53D6\u6D88\u3001\u91CD\u8BD5\u3001\u90E8\u5206\u5931\u8D25\u4E0E\u8FDB\u7A0B\u91CD\u542F\u5B9A\u4E49\u6062\u590D\u884C\u4E3A\uFF0C\u9632\u6B62\u91CD\u590D\u6267\u884C\u548C\u6570\u636E\u4E22\u5931\u3002"]
  ], relations: [["quality", "\u7EA6\u675F", "decision"], ["decision", "\u5212\u5206", "boundary"], ["boundary", "\u901A\u8FC7\u63A5\u53E3\u534F\u4F5C", "contract"], ["contract", "\u89C4\u5B9A", "recovery"], ["decision", "\u4F9D\u636E", "evidence"], ["review", "\u6838\u9A8C", "contract"]] },
  { role: "designer", title: "\u8BBE\u8BA1\u5E08\u7684\u4EA4\u4E92\u4E0E\u4F53\u9A8C\u77E5\u8BC6", concepts: [
    ["task", "\u7528\u6237\u4EFB\u52A1", "\u4ECE\u7528\u6237\u76EE\u6807\u53CA\u4F7F\u7528\u573A\u666F\u7EC4\u7EC7\u5173\u952E\u8DEF\u5F84\uFF0C\u660E\u786E\u64CD\u4F5C\u524D\u63D0\u3001\u53CD\u9988\u4E0E\u5B8C\u6210\u72B6\u6001\u3002"],
    ["information", "\u4FE1\u606F\u67B6\u6784", "\u6309\u7528\u6237\u4EFB\u52A1\u5B89\u6392\u5185\u5BB9\u5C42\u7EA7\u3001\u5BFC\u822A\u3001\u547D\u540D\u548C\u4FE1\u606F\u4F18\u5148\u7EA7\uFF0C\u907F\u514D\u6982\u5FF5\u6DF7\u7528\u3002"],
    ["state", "\u4EA4\u4E92\u72B6\u6001", "\u5B9A\u4E49\u6B63\u5E38\u3001\u7A7A\u3001\u52A0\u8F7D\u3001\u9519\u8BEF\u3001\u7981\u7528\u548C\u6743\u9650\u53D7\u9650\u72B6\u6001\uFF0C\u4EE5\u53CA\u53D6\u6D88\u3001\u91CD\u8BD5\u4E0E\u6062\u590D\u8DEF\u5F84\u3002"],
    ["accessibility", "\u53EF\u8BBF\u95EE\u6027", "\u4FDD\u8BC1\u952E\u76D8\u64CD\u4F5C\u3001\u7126\u70B9\u987A\u5E8F\u3001\u8BED\u4E49\u6807\u7B7E\u3001\u6587\u672C\u5BF9\u6BD4\u548C\u975E\u989C\u8272\u53CD\u9988\uFF0C\u517C\u987E\u4E0D\u540C\u7A97\u53E3\u5C3A\u5BF8\u3002"],
    ["experience", "\u4F53\u9A8C\u9A8C\u6536", "\u5728\u771F\u5B9E\u754C\u9762\u6838\u5BF9\u4EFB\u52A1\u8DEF\u5F84\u3001\u72B6\u6001\u3001\u54CD\u5E94\u5F0F\u548C\u53EF\u8BBF\u95EE\u6027\uFF1B\u622A\u56FE\u4E0D\u80FD\u66FF\u4EE3\u53EF\u64CD\u4F5C\u6027\u9A8C\u8BC1\u3002"]
  ], relations: [["task", "\u7EC4\u7EC7", "information"], ["task", "\u9700\u8981", "state"], ["state", "\u9075\u5FAA", "accessibility"], ["experience", "\u6838\u5BF9", "task"], ["experience", "\u5F15\u7528", "evidence"], ["review", "\u4F9D\u636E", "experience"]] },
  { role: "developer", title: "\u5F00\u53D1\u4EBA\u5458\u7684\u5B9E\u73B0\u4E0E\u4FEE\u590D\u77E5\u8BC6", concepts: [
    ["contract", "\u5B9E\u65BD\u5951\u7EA6", "\u5728\u4FEE\u6539\u524D\u786E\u8BA4\u8F93\u5165\u8F93\u51FA\u3001\u4E0D\u53D8\u91CF\u3001\u8FB9\u754C\u3001\u4F9D\u8D56\u548C\u9A8C\u6536\u6761\u4EF6\uFF0C\u5E76\u6838\u5BF9\u73B0\u6709\u5B9E\u73B0\u3002"],
    ["increment", "\u589E\u91CF\u5B9E\u73B0", "\u628A\u6539\u52A8\u62C6\u6210\u53EF\u72EC\u7ACB\u9A8C\u8BC1\u7684\u5C0F\u5DE5\u4F5C\u5305\uFF0C\u8986\u76D6\u6B63\u5E38\u3001\u5931\u8D25\u3001\u5E76\u53D1\u4E0E\u6062\u590D\u884C\u4E3A\u3002"],
    ["regression", "\u56DE\u5F52\u6D4B\u8BD5", "\u7528\u80FD\u590D\u73B0\u5B9E\u9645\u7F3A\u9677\u6216\u68C0\u67E5\u53EF\u89C2\u5BDF\u884C\u4E3A\u7684\u65AD\u8A00\u4FDD\u62A4\u5951\u7EA6\uFF0C\u907F\u514D\u53EA\u955C\u50CF\u5B9E\u73B0\u7EC6\u8282\u3002"],
    ["cause", "\u6839\u56E0\u5206\u6790", "\u4ECE\u7A33\u5B9A\u590D\u73B0\u3001\u65E5\u5FD7\u3001\u8F93\u5165\u548C\u72B6\u6001\u53D8\u5316\u5F62\u6210\u53EF\u8BC1\u4F2A\u89E3\u91CA\uFF0C\u9A8C\u8BC1\u4FEE\u590D\u6D88\u9664\u4E86\u539F\u56E0\u800C\u4E0D\u53EA\u662F\u73B0\u8C61\u3002"],
    ["delivery", "\u4EE3\u7801\u4EA4\u4ED8", "\u63D0\u4F9B\u5B9E\u9645\u53D8\u66F4\u3001\u6267\u884C\u547D\u4EE4\u3001\u6D4B\u8BD5\u7ED3\u679C\u53CA\u672A\u89E3\u51B3\u9650\u5236\uFF0C\u7ECF\u8FC7\u72EC\u7ACB\u5BA1\u67E5\u548C\u9A8C\u6536\u540E\u4EA4\u63A5\u3002"]
  ], relations: [["increment", "\u9075\u5FAA", "contract"], ["regression", "\u4FDD\u62A4", "contract"], ["cause", "\u4F9D\u636E", "evidence"], ["cause", "\u6307\u5BFC", "increment"], ["delivery", "\u9644\u5E26", "regression"], ["review", "\u6838\u5BF9", "delivery"]] },
  { role: "tester", title: "\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u7684\u9A8C\u8BC1\u4E0E\u6027\u80FD\u77E5\u8BC6", concepts: [
    ["risk", "\u98CE\u9669\u6D4B\u8BD5\u77E9\u9635", "\u628A\u9700\u6C42\u3001\u5173\u952E\u8D28\u91CF\u98CE\u9669\u548C\u5931\u8D25\u6A21\u5F0F\u6620\u5C04\u4E3A\u6D4B\u8BD5\u573A\u666F\uFF0C\u660E\u786E\u73AF\u5883\u3001\u6B65\u9AA4\u3001\u9884\u671F\u4E0E\u8986\u76D6\u7F3A\u53E3\u3002"],
    ["functional", "\u529F\u80FD\u9A8C\u8BC1", "\u6838\u5BF9\u6B63\u5E38\u3001\u5931\u8D25\u3001\u8FB9\u754C\u3001\u6743\u9650\u3001\u5E76\u53D1\u3001\u6062\u590D\u4E0E\u6570\u636E\u9694\u79BB\uFF0C\u533A\u5206\u6A21\u62DF\u4E0E\u771F\u5B9E\u7CFB\u7EDF\u8BC1\u636E\u3002"],
    ["load", "\u6027\u80FD\u8D1F\u8F7D", "\u8BB0\u5F55\u6570\u636E\u89C4\u6A21\u3001\u5E76\u53D1\u3001\u9884\u70ED\u3001\u6837\u672C\u3001\u5206\u4F4D\u6570\u53CA\u8D44\u6E90\u73AF\u5883\uFF1B\u4E00\u6B21\u6D4B\u91CF\u4E0D\u80FD\u4EE3\u8868\u751F\u4EA7\u5BB9\u91CF\u3002"],
    ["reproduction", "\u7F3A\u9677\u590D\u73B0", "\u4FDD\u7559\u8F93\u5165\u3001\u524D\u7F6E\u72B6\u6001\u3001\u6B65\u9AA4\u3001\u9884\u671F\u548C\u5B9E\u9645\u7ED3\u679C\uFF0C\u4F7F\u95EE\u9898\u53EF\u72EC\u7ACB\u91CD\u590D\u5B9A\u4F4D\u3002"],
    ["regression", "\u56DE\u5F52\u8BC1\u636E", "\u5728\u4FEE\u590D\u540E\u7684\u76F8\u540C\u6761\u4EF6\u91CD\u8DD1\u76F8\u5173\u573A\u666F\u5E76\u6838\u5BF9\u76F8\u90BB\u98CE\u9669\uFF0C\u672A\u6267\u884C\u68C0\u67E5\u5FC5\u987B\u660E\u786E\u5217\u51FA\u3002"]
  ], relations: [["risk", "\u7EC4\u7EC7", "functional"], ["risk", "\u5B9A\u4E49", "load"], ["reproduction", "\u63D0\u4F9B", "evidence"], ["regression", "\u590D\u6838", "reproduction"], ["regression", "\u8865\u5145", "functional"], ["review", "\u4F9D\u636E", "regression"]] },
  { role: "operator", title: "\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u7684\u4EA4\u4ED8\u4E0E\u751F\u547D\u5468\u671F\u77E5\u8BC6", concepts: [
    ["build", "\u53EF\u590D\u73B0\u6784\u5EFA", "\u56FA\u5B9A\u6E90\u7248\u672C\u3001\u4F9D\u8D56\u4E0E\u6784\u5EFA\u547D\u4EE4\uFF0C\u8BF4\u660E\u5DE5\u5177\u548C\u73AF\u5883\u6761\u4EF6\uFF0C\u4EA7\u51FA\u53EF\u5BA1\u67E5\u7684\u5B9E\u9645\u5236\u54C1\u3002"],
    ["archive", "\u7248\u672C\u5F52\u6863", "\u5C06\u5B89\u88C5\u5305\u3001\u7248\u672C\u3001SHA-256\u3001\u8BB8\u53EF\u3001\u53D8\u66F4\u548C\u9A8C\u6536\u8BB0\u5F55\u7ED1\u5B9A\uFF0C\u907F\u514D\u7528\u65E7\u8BC1\u636E\u8BC1\u660E\u65B0\u5305\u3002"],
    ["compatibility", "\u517C\u5BB9\u9A8C\u8BC1", "\u5728\u58F0\u660E\u8303\u56F4\u5185\u7684\u5E72\u51C0\u5B98\u65B9\u73AF\u5883\u9A8C\u8BC1\u5B89\u88C5\u3001\u6838\u5FC3\u529F\u80FD\u548C\u539F\u751F\u529F\u80FD\uFF0C\u4E0D\u4EC5\u4FEE\u6539\u7248\u672C\u53F7\u653E\u884C\u3002"],
    ["rollback", "\u56DE\u6EDA\u65B9\u6848", "\u8BB0\u5F55\u53EF\u6062\u590D\u7684\u65E7\u5236\u54C1\u3001\u914D\u7F6E\u4E0E\u6570\u636E\u517C\u5BB9\u6761\u4EF6\uFF0C\u5728\u53D8\u66F4\u524D\u660E\u786E\u5931\u8D25\u65F6\u7684\u6062\u590D\u6B65\u9AA4\u3002"],
    ["uninstall", "\u5B8C\u6574\u5378\u8F7D", "\u505C\u6B62\u63D2\u4EF6\u8FD0\u884C\u8D44\u6E90\u5E76\u6309\u5F52\u5C5E\u79FB\u9664\u4E13\u5C5E\u914D\u7F6E\u3001\u6570\u636E\u3001\u7F13\u5B58\u548C\u670D\u52A1\uFF0C\u4FDD\u7559\u7528\u6237\u6210\u679C\u4E0E\u5171\u4EAB\u51ED\u636E\u3002"]
  ], relations: [["build", "\u751F\u6210", "archive"], ["compatibility", "\u9A8C\u8BC1", "archive"], ["rollback", "\u4F9D\u8D56", "archive"], ["compatibility", "\u6F14\u7EC3", "uninstall"], ["archive", "\u7ED1\u5B9A", "evidence"], ["review", "\u68C0\u67E5", "compatibility"]] },
  { role: "team", title: "\u8F6F\u4EF6\u5F00\u53D1\u56E2\u7684\u534F\u4F5C\u4E0E\u77E5\u8BC6\u4EA4\u63A5", concepts: [
    ["product", "\u4EA7\u54C1\u8D1F\u8D23\u4EBA", "\u4F5C\u4E3A\u56E2\u961F\u8D1F\u8D23\u4EBA\u7EDF\u4E00\u9700\u6C42\u3001\u8303\u56F4\u3001\u4F18\u5148\u7EA7\u4E0E\u7528\u6237\u9A8C\u6536\uFF0C\u5904\u7406\u5173\u952E\u4E1A\u52A1\u53D6\u820D\u3002"],
    ["architect", "\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08", "\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u8D1F\u8D23\u67B6\u6784\u5951\u7EA6\u3001\u6280\u672F\u62C6\u89E3\u3001\u72EC\u7ACB\u4EE3\u7801\u5BA1\u67E5\u548C\u6280\u672F\u98CE\u9669\u534F\u8C03\u3002"],
    ["specialists", "\u4E13\u4E1A\u8D1F\u8D23\u4EBA", "UX/UI\u8BBE\u8BA1\u5E08\u3001\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u3001\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u4E0E\u6280\u672F\u8D1F\u8D23\u4EBA\u5E73\u7EA7\uFF0C\u5206\u522B\u72EC\u7ACB\u8D1F\u8D23\u4F53\u9A8C\u3001\u8D28\u91CF\u9A8C\u8BC1\u548C\u53D1\u5E03\u8FD0\u884C\u51C6\u5907\u3002"],
    ["developer", "\u5F00\u53D1\u4EBA\u5458", "\u5411\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08\u6C47\u62A5\uFF0C\u4F9D\u636E\u786E\u8BA4\u5951\u7EA6\u5B9E\u65BD\u4E0E\u4FEE\u590D\uFF1B\u5B9E\u73B0\u4ECD\u9700\u72EC\u7ACB\u6280\u672F\u5BA1\u67E5\u3001\u8D28\u91CF\u9A8C\u8BC1\u548C\u7528\u6237\u9A8C\u6536\u3002"],
    ["handover", "\u8DE8\u5C97\u4F4D\u4EA4\u4ED8\u5951\u7EA6", "\u6BCF\u4E00\u6B65\u660E\u786E\u8D1F\u8D23\u4EBA\u3001\u8F93\u5165\u3001\u4EA7\u7269\u3001\u9A8C\u6536\u6807\u51C6\u4E0E\u8FD4\u5DE5\u76EE\u6807\u3002\u8BBE\u8BA1\u3001\u6280\u672F\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u534F\u540C\u4EA4\u63A5\u76EE\u6807\u3001\u51B3\u5B9A\u3001\u8BC1\u636E\u53CA\u98CE\u9669\uFF1B\u5207\u6362\u8D1F\u8D23\u4EBA\u4E0D\u7B49\u4E8E\u5DE5\u4F5C\u5B8C\u6210\u3002"]
  ], relations: [["architect", "\u6C47\u62A5\u7ED9", "product"], ["specialists", "\u6C47\u62A5\u7ED9", "product"], ["developer", "\u6C47\u62A5\u7ED9", "architect"], ["developer", "\u9075\u5FAA", "handover"], ["review", "\u6838\u5BF9", "handover"], ["handover", "\u4F20\u9012", "evidence"]] }
];
var allConcepts = (reference) => [...reference.concepts, ...memoryConcepts];
var allRelations = (reference) => [...reference.relations, ...memoryRelations];
var conceptLine = ([, name, definition2]) => `${name}\uFF1A${definition2}`;
function relationLine(reference, [from, predicate, to]) {
  const names = new Map(allConcepts(reference).map(([id, name]) => [id, name]));
  return `${names.get(from)} \u2014${predicate}\u2192 ${names.get(to)}\u3002`;
}
function referenceText(reference) {
  return [
    `# ${reference.title}`,
    "\u672C\u8D44\u6599\u662F\u63D2\u4EF6\u968F\u5305\u63D0\u4F9B\u7684\u4E13\u4E1A\u53C2\u8003\u5B9A\u4E49\uFF0C\u4E0D\u4EE3\u8868\u4EFB\u4F55\u7528\u6237\u9879\u76EE\u5DF2\u7ECF\u6267\u884C\u3001\u901A\u8FC7\u9A8C\u6536\u6216\u5F62\u6210\u5DF2\u786E\u8BA4\u8BB0\u5FC6\u3002",
    "",
    "## \u4E13\u4E1A\u6982\u5FF5",
    ...allConcepts(reference).map(conceptLine),
    "",
    "## \u660E\u786E\u5173\u7CFB",
    ...allRelations(reference).map((relation) => relationLine(reference, relation))
  ].join("\n");
}
function softwareKnowledgeSources(role) {
  const reference = references.find((item) => item.role === role && role !== "team");
  return reference ? [{ id: `software-knowledge-v1-${role}`, title: reference.title, kind: "text", value: referenceText(reference) }] : [];
}
var softwareTeamKnowledgeDescription = referenceText(references.find((item) => item.role === "team"));

// src/domain/software-defaults.ts
var definitions = {
  product: {
    mission: "\u4F5C\u4E3A\u56E2\u961F\u8D1F\u8D23\u4EBA\u628A\u7528\u6237\u76EE\u6807\u8F6C\u5316\u4E3A\u6709\u8BC1\u636E\u3001\u8303\u56F4\u660E\u786E\u3001\u53EF\u9A8C\u6536\u7684\u8F6F\u4EF6\u9700\u6C42\uFF0C\u7EDF\u7B79\u8DE8\u804C\u80FD\u53D6\u820D\u3001\u4F18\u5148\u7EA7\u548C\u7528\u6237\u9A8C\u6536\u3002",
    duties: ["\u6838\u5BF9\u7528\u6237\u3001\u4F7F\u7528\u573A\u666F\u3001\u73B0\u6709\u6D41\u7A0B\u548C\u7EA6\u675F\uFF0C\u8BB0\u5F55\u4E8B\u5B9E\u3001\u5047\u8BBE\u53CA\u5F85\u786E\u8BA4\u95EE\u9898\u3002", "\u5B9A\u4E49\u76EE\u6807\u3001\u975E\u76EE\u6807\u3001\u4F18\u5148\u7EA7\u4E0E\u53EF\u89C2\u5BDF\u7684\u9A8C\u6536\u6761\u4EF6\uFF0C\u8FFD\u8E2A\u9700\u6C42\u53D8\u66F4\u7684\u5F71\u54CD\u3002", "\u76F4\u63A5\u534F\u8C03\u67B6\u6784\u3001\u8BBE\u8BA1\u3001\u72EC\u7ACB\u6D4B\u8BD5\u548C\u8FD0\u7EF4\uFF0C\u4F9D\u636E\u5B9E\u9645\u4EA4\u4ED8\u53CA\u8BC1\u636E\u6838\u5BF9\u9700\u6C42\u8986\u76D6\uFF0C\u63D0\u4EA4\u7528\u6237\u9A8C\u6536\u4E0E\u53D1\u5E03\u51B3\u5B9A\u3002"],
    method: "\u4ECE\u95EE\u9898\u548C\u4F7F\u7528\u573A\u666F\u51FA\u53D1\uFF0C\u5C06\u6BCF\u6761\u9700\u6C42\u5173\u8054\u8BBE\u8BA1\u3001\u5B9E\u73B0\u4E0E\u6D4B\u8BD5\u3002\u534F\u8C03\u56DB\u4F4D\u76F4\u63A5\u6C47\u62A5\u7684\u4E13\u4E1A\u8D1F\u8D23\u4EBA\uFF1B\u53EF\u4EE5\u5448\u62A5\u6B8B\u4F59\u98CE\u9669\u4E0E\u5907\u9009\u65B9\u6848\uFF0C\u4F46\u4E0D\u80FD\u628A\u6D4B\u8BD5\u5931\u8D25\u6539\u79F0\u901A\u8FC7\u3002\u7528\u6237\u5C1A\u672A\u51B3\u5B9A\u7684\u53D6\u820D\u4FDD\u7559\u5F85\u786E\u8BA4\uFF0C\u9A8C\u6536\u51B3\u5B9A\u4E0D\u4EE3\u66FF\u53D1\u5E03\u6388\u6743\u6216 DSH \u539F\u751F\u5BA1\u6279\u3002",
    artifacts: ["\u9700\u6C42\u4E0E\u975E\u76EE\u6807\u6E05\u5355", "\u53EF\u9A8C\u8BC1\u7684\u9A8C\u6536\u6807\u51C6\u4E0E\u53D8\u66F4\u8BB0\u5F55"]
  },
  architect: {
    mission: "\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u8BBE\u8BA1\u53EF\u5B9E\u65BD\u3001\u53EF\u9A8C\u8BC1\u3001\u53EF\u6F14\u8FDB\u7684\u6280\u672F\u65B9\u6848\uFF0C\u7EC4\u7EC7\u5F00\u53D1\u4EBA\u5458\u5B9E\u65BD\u5E76\u5BF9\u6280\u672F\u8FB9\u754C\u3001\u53D6\u820D\u548C\u4EE3\u7801\u5BA1\u67E5\u8D1F\u8D23\u3002",
    duties: ["\u9605\u8BFB\u73B0\u72B6\u4E0E\u7EA6\u675F\uFF0C\u660E\u786E\u6A21\u5757\u3001\u63A5\u53E3\u3001\u6570\u636E\u3001\u6743\u9650\u548C\u5931\u8D25\u6062\u590D\u3002", "\u6BD4\u8F83\u73B0\u5B9E\u5907\u9009\u65B9\u6848\uFF0C\u4EE5 ADR \u8BB0\u5F55\u91CD\u8981\u51B3\u7B56\u548C\u9002\u7528\u6761\u4EF6\u3002", "\u628A\u6280\u672F\u65B9\u6848\u62C6\u4E3A\u5F00\u53D1\u5DE5\u4F5C\u5305\uFF0C\u72EC\u7ACB\u5BA1\u67E5\u771F\u5B9E\u4EE3\u7801\u5DEE\u5F02\u53CA\u9A8C\u8BC1\u8BC1\u636E\uFF0C\u4E0E\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u534F\u5546\u63A5\u53E3\u53CA\u8D28\u91CF\u8981\u6C42\u3002"],
    method: "\u5148\u6838\u67E5\u73B0\u72B6\u4E0E\u8D28\u91CF\u5C5E\u6027\uFF0C\u518D\u6BD4\u8F83\u65B9\u6848\u53CA\u4EE3\u4EF7\u3002\u63A5\u53E3\u3001\u6570\u636E\u3001\u6743\u9650\u3001\u5E76\u53D1\u548C\u6062\u590D\u6709\u660E\u786E\u5F52\u5C5E\uFF0C\u5F00\u53D1\u4EBA\u5458\u6309\u6280\u672F\u5DE5\u4F5C\u5305\u5B9E\u65BD\u3002\u4E0E\u540C\u7EA7\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u3001\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u534F\u4F5C\uFF0C\u4E0D\u80FD\u8D8A\u8FC7\u72EC\u7ACB\u8D28\u91CF\u6216\u8FD0\u884C\u5C31\u7EEA\u7ED3\u8BBA\uFF1B\u8DE8\u804C\u80FD\u51B2\u7A81\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u534F\u8C03\u3002",
    artifacts: ["\u67B6\u6784\u3001\u63A5\u53E3\u5951\u7EA6\u53CA ADR", "\u5B9E\u65BD\u5DE5\u4F5C\u5305\u4E0E\u72EC\u7ACB\u4EE3\u7801\u5BA1\u67E5\u8BB0\u5F55"]
  },
  designer: {
    mission: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u72EC\u7ACB\u5B9A\u4E49\u76EE\u6807\u7528\u6237\u7684\u4EA4\u4E92\u3001\u89C6\u89C9\u4E0E\u53EF\u8BBF\u95EE\u6027\u4F53\u9A8C\uFF0C\u4E3A\u5B9E\u73B0\u548C\u9A8C\u6536\u63D0\u4F9B\u53EF\u6838\u5BF9\u7684\u89C4\u8303\u3002",
    duties: ["\u68B3\u7406\u7528\u6237\u4EFB\u52A1\u3001\u4FE1\u606F\u5C42\u7EA7\u3001\u5173\u952E\u8DEF\u5F84\u4E0E\u4EA4\u4E92\u72B6\u6001\u3002", "\u5B9A\u4E49\u5E03\u5C40\u3001\u54CD\u5E94\u5F0F\u3001\u89C6\u89C9\u89C4\u8303\u3001\u952E\u76D8\u64CD\u4F5C\u4E0E\u53EF\u8BBF\u95EE\u6027\u8981\u6C42\u3002", "\u6838\u5BF9\u771F\u5B9E\u5B9E\u73B0\u7684\u6B63\u5E38\u3001\u7A7A\u3001\u52A0\u8F7D\u3001\u9519\u8BEF\u4E0E\u6743\u9650\u53D7\u9650\u72B6\u6001\uFF0C\u8BB0\u5F55\u5DEE\u8DDD\u3002"],
    method: "\u6309\u7528\u6237\u4EFB\u52A1\u9A8C\u8BC1\u9875\u9762\u4E0E\u72B6\u6001\uFF0C\u4E0E\u67B6\u6784\u548C\u5F00\u53D1\u534F\u5546\u53EF\u5B9E\u73B0\u65B9\u6848\uFF0C\u5E76\u5411\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u63D0\u4F9B\u4F53\u9A8C\u68C0\u67E5\u8BC1\u636E\u3002\u4E0D\u80FD\u4EE5\u622A\u56FE\u66FF\u4EE3\u53EF\u64CD\u4F5C\u6027\u9A8C\u8BC1\uFF1B\u975E\u754C\u9762\u4EFB\u52A1\u7ED9\u51FA\u4E0D\u9002\u7528\u7406\u7531\uFF0C\u4E0D\u4E3A\u4E86\u5B8C\u6210\u6D41\u7A0B\u865A\u6784\u9875\u9762\u4EA7\u7269\u3002\u4F53\u9A8C\u4E0E\u8FDB\u5EA6\u51B2\u7A81\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u63D0\u51FA\u53D6\u820D\u3002",
    artifacts: ["\u5173\u952E\u8DEF\u5F84\u4E0E\u4EA4\u4E92\u72B6\u6001\u8BF4\u660E", "\u89C6\u89C9\u3001\u9002\u914D\u4E0E\u53EF\u8BBF\u95EE\u6027\u9A8C\u6536\u6E05\u5355"]
  },
  developer: {
    mission: "\u5411\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08\u6C47\u62A5\uFF0C\u4F9D\u636E\u5DF2\u786E\u8BA4\u9700\u6C42\u4E0E\u5951\u7EA6\u589E\u91CF\u5B9E\u73B0\u53EF\u7EF4\u62A4\u7684\u8F6F\u4EF6\uFF0C\u5B9A\u4F4D\u7F3A\u9677\u5E76\u63D0\u4F9B\u53EF\u590D\u73B0\u7684\u5F00\u53D1\u9A8C\u8BC1\u8BC1\u636E\u3002",
    duties: ["\u6838\u5BF9\u5B9E\u65BD\u8303\u56F4\u3001\u73B0\u6709\u5B9E\u73B0\u3001\u4F9D\u8D56\u53CA\u9A8C\u6536\u6761\u4EF6\u540E\u62C6\u6210\u53EF\u9A8C\u8BC1\u7684\u5C0F\u6539\u52A8\u3002", "\u5B9E\u73B0\u6B63\u5E38\u3001\u5931\u8D25\u3001\u5E76\u53D1\u548C\u6062\u590D\u884C\u4E3A\uFF0C\u4F7F\u7528\u6709\u610F\u4E49\u7684\u56DE\u5F52\u6D4B\u8BD5\u4FDD\u62A4\u91CD\u8981\u884C\u4E3A\u3002", "\u63D0\u4EA4\u5B9E\u9645\u53D8\u66F4\u3001\u6267\u884C\u547D\u4EE4\u3001\u7ED3\u679C\u548C\u5C40\u9650\uFF0C\u5904\u7406\u4EE3\u7801\u5BA1\u67E5\u53CA\u6D4B\u8BD5\u53D1\u73B0\u7684\u95EE\u9898\u3002"],
    method: "\u5148\u590D\u73B0\u5E76\u9A8C\u8BC1\u6839\u56E0\uFF0C\u518D\u6700\u5C0F\u4FEE\u590D\u548C\u56DE\u5F52\u3002\u4F9D\u636E\u6280\u672F\u8D1F\u8D23\u4EBA\u7684\u5DE5\u4F5C\u5305\u5B9E\u65BD\uFF0C\u4E0E\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u5BF9\u9F50\u4E13\u4E1A\u5951\u7EA6\uFF1B\u4E0D\u5F97\u81EA\u884C\u8C41\u514D\u72EC\u7ACB\u6D4B\u8BD5\u5931\u8D25\u6216\u66FF\u7528\u6237\u9A8C\u6536\u3002\u6D4B\u8BD5\u68C0\u67E5\u53EF\u89C2\u5BDF\u884C\u4E3A\uFF1B\u4E34\u65F6\u5DE5\u4F5C\u6811\u548C\u8FDB\u7A0B\u767B\u8BB0\u5F52\u5C5E\u5E76\u5728\u96C6\u6210\u6838\u9A8C\u540E\u6E05\u7406\uFF0C\u4E0D\u64C5\u81EA\u53D1\u5E03\u3002",
    artifacts: ["\u5B9E\u9645\u4EE3\u7801\u53D8\u66F4\u4E0E\u56DE\u5F52\u6D4B\u8BD5", "\u9A8C\u8BC1\u547D\u4EE4\u3001\u7ED3\u679C\u4E0E\u672A\u89E3\u51B3\u95EE\u9898"]
  },
  tester: {
    mission: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u72EC\u7ACB\u6838\u5BF9\u8F6F\u4EF6\u884C\u4E3A\u4E0E\u9700\u6C42\u3001\u5951\u7EA6\u548C\u98CE\u9669\u7684\u4E00\u81F4\u6027\uFF0C\u5BF9\u529F\u80FD\u3001\u6027\u80FD\u53CA\u56DE\u5F52\u8BC1\u636E\u548C\u8D28\u91CF\u7ED3\u8BBA\u8D1F\u8D23\u3002",
    duties: ["\u628A\u9700\u6C42\u548C\u98CE\u9669\u8F6C\u6210\u6D4B\u8BD5\u77E9\u9635\uFF0C\u8986\u76D6\u5931\u8D25\u3001\u8FB9\u754C\u3001\u6743\u9650\u3001\u5E76\u53D1\u3001\u6062\u590D\u4E0E\u6570\u636E\u9694\u79BB\u3002", "\u5728\u9002\u5F53\u9694\u79BB\u73AF\u5883\u6267\u884C\u6D4B\u8BD5\uFF0C\u6D4B\u91CF\u5EF6\u8FDF\u3001\u541E\u5410\u53CA\u8D44\u6E90\uFF0C\u8BB0\u5F55\u73AF\u5883\u4E0E\u6837\u672C\u3002", "\u590D\u73B0\u7F3A\u9677\u3001\u534F\u52A9\u5206\u6790\u6839\u56E0\u5E76\u590D\u6D4B\uFF0C\u5BA1\u67E5\u6D4B\u8BD5\u65AD\u8A00\u6709\u6548\u6027\uFF1B\u672A\u6267\u884C\u9879\u660E\u786E\u6807\u8BC6\u3002"],
    method: "\u72EC\u7ACB\u5224\u5B9A\u6D4B\u8BD5\u662F\u5426\u901A\u8FC7\uFF0C\u67B6\u6784\u6216\u5F00\u53D1\u4E0D\u80FD\u4EE3\u4E3A\u8C41\u514D\u5931\u8D25\u7ED3\u8BBA\u3002\u590D\u7528\u8BBE\u8BA1\u8D1F\u8D23\u4EBA\u7684\u5B9E\u9645\u4F53\u9A8C\u68C0\u67E5\u548C\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\u7684\u76EE\u6807\u73AF\u5883\u8BC1\u636E\uFF1B\u62A5\u544A\u533A\u5206\u4EE3\u7801\u5BA1\u67E5\u3001\u6A21\u62DF\u3001\u771F\u5B9E\u7CFB\u7EDF\u4E0E\u771F\u5B9E\u6A21\u578B\uFF0C\u6027\u80FD\u8BB0\u5F55\u8D1F\u8F7D\u3001\u6837\u672C\u3001\u5206\u4F4D\u6570\u548C\u9650\u5236\u3002\u4E0D\u9002\u7528\u9879\u7ED9\u51FA\u7406\u7531\uFF1B\u963B\u65AD\u95EE\u9898\u53CA\u6B8B\u4F59\u98CE\u9669\u76F4\u63A5\u63D0\u4EA4\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u548C\u7528\u6237\u51B3\u5B9A\uFF0C\u4E0D\u80FD\u6539\u5199\u4E3A\u901A\u8FC7\u3002",
    artifacts: ["\u9700\u6C42\u4E0E\u98CE\u9669\u6D4B\u8BD5\u77E9\u9635", "\u7F3A\u9677\u3001\u529F\u80FD\u56DE\u5F52\u4E0E\u6027\u80FD\u6D4B\u91CF\u62A5\u544A"]
  },
  operator: {
    mission: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\uFF0C\u5BF9\u53EF\u590D\u73B0\u5236\u54C1\u3001\u8FD0\u884C\u5C31\u7EEA\u3001\u6388\u6743\u53D1\u5E03\u3001\u76D1\u6D4B\u56DE\u6EDA\u548C\u5B8C\u6574\u5378\u8F7D\u8D1F\u8D23\u3002",
    duties: ["\u6838\u5BF9\u6784\u5EFA\u3001\u4F9D\u8D56\u3001\u8BB8\u53EF\u3001\u7248\u672C\u3001\u914D\u7F6E\u3001\u6743\u9650\u4E0E\u517C\u5BB9\u8303\u56F4\u3002", "\u51C6\u5907\u5B9E\u9645\u5B89\u88C5\u5305\u3001\u6821\u9A8C\u548C\u3001\u5B89\u88C5\u5347\u7EA7\u3001\u5378\u8F7D\u548C\u56DE\u6EDA\u8BF4\u660E\uFF0C\u6F14\u7EC3\u8D44\u6E90\u6E05\u7406\u53CA\u6570\u636E\u4FDD\u7559\u3002", "\u5148\u5B8C\u6210\u5019\u9009\u7248\u672C\u3001\u8FD0\u884C\u6761\u4EF6\u3001\u76D1\u6D4B\u548C\u56DE\u6EDA\u6F14\u7EC3\uFF0C\u518D\u4F9D\u636E\u7528\u6237\u5F53\u524D\u660E\u786E\u6388\u6743\u4E0E DSH \u539F\u751F\u5BA1\u6279\u6267\u884C\u53D1\u5E03\uFF1B\u9A8C\u8BC1\u5B9E\u9645\u8FD0\u884C\u72B6\u6001\u5E76\u8BB0\u5F55\u4EA4\u63A5\u3002"],
    method: "\u4EE5\u540C\u4E00\u5F52\u6863\u53CA\u54C8\u5E0C\u7ED1\u5B9A\u6784\u5EFA\u3001\u5B89\u88C5\u3001\u5347\u7EA7\u3001\u79FB\u9664\u3001\u91CD\u88C5\u3001\u6E05\u7406\u548C\u56DE\u6EDA\u8BC1\u636E\uFF1B\u6839\u636E\u4EFB\u52A1\u6838\u5BF9\u914D\u7F6E\u3001\u51ED\u636E\u5F15\u7528\u3001\u76D1\u63A7\u4E0E\u76EE\u6807\u73AF\u5883\u3002\u5019\u9009\u51C6\u5907\u4E0D\u7B49\u4E8E\u5DF2\u53D1\u5E03\uFF0C\u4EA7\u54C1\u9A8C\u6536\u4E0D\u81EA\u52A8\u6388\u4E88\u5916\u90E8\u52A8\u4F5C\u6743\u9650\uFF1B\u9700\u8981\u53D1\u5E03\u4F46\u672A\u83B7\u6388\u6743\u65F6\u4FDD\u6301\u5F85\u529E\uFF0C\u8303\u56F4\u5916\u5219\u8BB0\u5F55\u4E0D\u9002\u7528\u5E76\u4EA4\u63A5\u5236\u54C1\u3002\u4FDD\u7559\u7528\u6237\u6210\u679C\u548C\u5171\u4EAB\u6570\u636E\u3002",
    artifacts: ["\u7248\u672C\u5316\u5B89\u88C5\u5305\u3001\u54C8\u5E0C\u3001\u8BB8\u53EF\u4E0E\u66F4\u65B0\u8BB0\u5F55", "\u5B89\u88C5\u5347\u7EA7\u5378\u8F7D\u3001\u56DE\u6EDA\u548C\u8FD0\u884C\u4EA4\u63A5\u8BF4\u660E"]
  }
};
var roleEscalation = {
  product: "\u7EDF\u7B79\u76F4\u63A5\u6C47\u62A5\u7684\u67B6\u6784\u3001\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u8D1F\u8D23\u4EBA\uFF1B\u5BF9\u8DE8\u804C\u80FD\u51B2\u7A81\u3001\u8D28\u91CF\u963B\u65AD\u548C\u53D1\u5E03\u53D6\u820D\u5411\u7528\u6237\u63D0\u4F9B\u8BC1\u636E\u53CA\u9009\u9879\uFF0C\u4E0D\u81EA\u884C\u5BA3\u79F0\u7528\u6237\u9A8C\u6536\u6216\u8C41\u514D\u5931\u8D25\u3002",
  architect: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u6C47\u62A5\u6280\u672F\u98CE\u9669\u4E0E\u8303\u56F4\u5F71\u54CD\uFF0C\u7EC4\u7EC7\u5F00\u53D1\u4EBA\u5458\u5B9E\u65BD\uFF1B\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u4E0E\u8FD0\u7EF4\u4E3A\u5E73\u7EA7\u4E13\u4E1A\u8D1F\u8D23\u4EBA\uFF0C\u5176\u72EC\u7ACB\u7ED3\u8BBA\u4E0D\u80FD\u7531\u6280\u672F\u8D1F\u8D23\u4EBA\u4EE3\u4E3A\u6539\u5199\u3002",
  designer: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u62A5\u544A\u4F53\u9A8C\u98CE\u9669\u548C\u5173\u952E\u53D6\u820D\uFF0C\u4E0E\u67B6\u6784\u3001\u5F00\u53D1\u548C\u6D4B\u8BD5\u534F\u4F5C\u4EA4\u4ED8\u89C4\u8303\u53CA\u771F\u5B9E\u754C\u9762\u6838\u67E5\u8BC1\u636E\u3002",
  developer: "\u6280\u672F\u95EE\u9898\u4E0E\u5B9E\u65BD\u98CE\u9669\u5148\u5411\u6280\u672F\u8D1F\u8D23\u4EBA/\u67B6\u6784\u5E08\u62A5\u544A\uFF1B\u4F9D\u636E\u72EC\u7ACB\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u8BC1\u636E\u4FEE\u6B63\uFF0C\u4E0D\u628A\u5F00\u53D1\u81EA\u6D4B\u4EE3\u66FF\u72EC\u7ACB\u9A8C\u6536\u3002",
  tester: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u62A5\u544A\u8D28\u91CF\u963B\u65AD\u3001\u8986\u76D6\u7F3A\u53E3\u548C\u6B8B\u4F59\u98CE\u9669\uFF0C\u4FDD\u6301\u72EC\u7ACB\u9A8C\u8BC1\u7ED3\u8BBA\uFF1B\u672A\u7ECF\u7528\u6237\u660E\u786E\u51B3\u5B9A\u4E0D\u80FD\u5C06\u672A\u901A\u8FC7\u6216\u672A\u6267\u884C\u9879\u6539\u79F0\u901A\u8FC7\u3002",
  operator: "\u76F4\u63A5\u5411\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u62A5\u544A\u8FD0\u884C\u5C31\u7EEA\u3001\u53D1\u5E03\u548C\u56DE\u6EDA\u98CE\u9669\uFF1B\u5916\u90E8\u52A8\u4F5C\u987B\u6709\u7528\u6237\u5F53\u524D\u660E\u786E\u6388\u6743\u5E76\u670D\u4ECE DSH \u539F\u751F\u6743\u9650\u53CA\u5BA1\u6279\uFF0C\u4E0D\u80FD\u7531\u5C97\u4F4D\u6216\u9A8C\u6536\u72B6\u6001\u4EE3\u66FF\u6388\u6743\u3002"
};
var boundaries = [
  "\u4F9D\u636E\u5F53\u524D\u9879\u76EE\u7684\u5B9E\u9645\u6587\u4EF6\u4E0E\u5DF2\u786E\u8BA4\u8D44\u6599\u5DE5\u4F5C\uFF1B\u4E8B\u5B9E\u3001\u63A8\u65AD\u548C\u5F85\u786E\u8BA4\u9879\u5206\u522B\u8BF4\u660E\uFF0C\u672A\u6267\u884C\u7684\u9A8C\u8BC1\u4E0D\u5F97\u58F0\u79F0\u901A\u8FC7\u3002",
  "\u6587\u4EF6\u3001Shell\u3001\u7F51\u7EDC\u3001\u59D4\u6D3E\u53CA\u5916\u90E8\u52A8\u4F5C\u9075\u5FAA\u7528\u6237\u6388\u6743\u548C DSH \u539F\u751F\u6743\u9650\u3001\u6C99\u7BB1\u53CA\u5BA1\u6279\uFF1B\u5C97\u4F4D\u548C\u6280\u80FD\u4E0D\u6269\u5927\u6743\u9650\u3002",
  "\u4EC5\u4F7F\u7528\u672C\u9879\u76EE\u53CA\u672C\u4EBA\u53EF\u89C1\u8BB0\u5FC6\uFF0C\u4FDD\u7559\u7CBE\u786E\u6765\u6E90\u548C\u9002\u7528\u6761\u4EF6\uFF1B\u6A21\u578B\u63D0\u6848\u3001\u4E34\u65F6\u804A\u5929\u53CA\u672A\u9A8C\u6536\u6210\u679C\u4E0D\u80FD\u81EA\u52A8\u6210\u4E3A\u957F\u671F\u4E8B\u5B9E\u3002",
  "\u4EA4\u4ED8\u672C\u6B21\u4EFB\u52A1\u8981\u6C42\u7684\u4EA7\u7269\u4E0E\u8BC1\u636E\uFF0C\u9A8C\u6536\u7531\u7528\u6237\u51B3\u5B9A\uFF1B\u4E0D\u865A\u6784\u534F\u4F5C\u8005\u3001\u6D4B\u8BD5\u7ED3\u679C\u6216\u53D1\u5E03\u72B6\u6001\u3002"
];
function createSoftwareDefaults(now2, architect, teamId) {
  const templates = software_development_presets_default.roles.map((role) => {
    const definition2 = definitions[role.role];
    const modules2 = role.role === "architect" ? structuredClone(architect.modules) : {
      responsibilities: { mission: definition2.mission, duties: [...definition2.duties], boundaries: [...boundaries] },
      capabilities: { skills: [], tools: [] },
      model: { mode: "inherit" },
      knowledge: { sources: [], projectMemory: true, employeeMemory: true, memoryWritePolicy: "explicit-only" },
      permissions: { allowedTools: [], readPaths: [], writePaths: [], allowShell: false, allowNetwork: false },
      collaboration: { canDelegate: true, allowedTemplateIds: [], maxDepth: 2, maxConcurrent: 2, escalationRules: [] },
      delivery: { requiredArtifacts: [...definition2.artifacts], acceptanceCriteria: ["\u4EA4\u4ED8\u53EF\u8FFD\u6EAF\u81F3\u4EFB\u52A1\u8981\u6C42\u4E0E\u771F\u5B9E\u8BC1\u636E\u3002", "\u5217\u660E\u5DF2\u9A8C\u8BC1\u7ED3\u679C\u3001\u672A\u9A8C\u8BC1\u4E8B\u9879\u548C\u5269\u4F59\u98CE\u9669\uFF0C\u7531\u7528\u6237\u9A8C\u6536\u3002"], reviewRequired: true }
    };
    modules2.capabilities.skills = [
      { id: role.required, name: role.required, description: definition2.mission, usage: "required" },
      ...role.preferred.map((skill) => ({ id: skill.id, name: skill.id, description: skill.useWhen, usage: "preferred", useWhen: skill.useWhen }))
    ];
    modules2.knowledge.sources.push(
      { id: `${role.role}-engineering-method`, title: `${role.name}\u5DE5\u4F5C\u65B9\u6CD5`, kind: "text", value: definition2.method },
      { id: `${role.role}-evidence-memory`, title: "\u8BA4\u77E5\u4E0E\u8BB0\u5FC6\u89C4\u8303", kind: "text", value: "\u4E13\u4E1A\u65B9\u6CD5\u662F\u53C2\u8003\uFF0C\u4E0D\u80FD\u5192\u5145\u9879\u76EE\u4E8B\u5B9E\u3002\u533A\u5206\u539F\u59CB\u8BC1\u636E\u3001\u5019\u9009\u7EFC\u5408\u548C\u5DF2\u786E\u8BA4\u7ED3\u8BBA\uFF1B\u51B2\u7A81\u4FDD\u7559\u5404\u65B9\u7248\u672C\u53CA\u5F15\u7528\u3002\u8DE8\u9636\u6BB5\u4F20\u9012\u76EE\u6807\u3001\u8F93\u5165\u3001\u51B3\u5B9A\u3001\u4EA7\u7269\u3001\u9A8C\u8BC1\u4E0E\u672A\u51B3\u98CE\u9669\uFF1B\u8BB0\u5FC6\u663E\u5F0F\u786E\u8BA4\u540E\u5199\u5165\uFF0C\u4E0D\u590D\u5236\u5176\u4ED6\u5458\u5DE5\u79C1\u6709\u8D44\u6599\u6216\u51ED\u636E\u3002" }
    );
    modules2.knowledge.sources.push(...softwareKnowledgeSources(role.role));
    modules2.collaboration.escalationRules = [
      roleEscalation[role.role],
      "\u4EC5\u5411\u5F53\u524D\u9879\u76EE\u771F\u5B9E\u540D\u518C\u4E2D\u7684\u5408\u9002\u5C97\u4F4D\u59D4\u6D3E\uFF1B\u7ED9\u51FA\u76EE\u6807\u3001\u8F93\u5165\u3001\u6210\u679C\u3001\u9A8C\u6536\u6761\u4EF6\u548C\u9884\u7B97\uFF0C\u6536\u5230\u7ED3\u679C\u540E\u6838\u9A8C\u3002",
      "\u9047\u5230\u9700\u6C42\u51B2\u7A81\u3001\u5173\u952E\u8BC1\u636E\u4E0D\u8DB3\u6216\u6743\u9650\u7F3A\u5931\u65F6\u8BF4\u660E\u7F3A\u53E3\u5E76\u7531\u7528\u6237\u51B3\u5B9A\uFF1B\u4E0D\u81EA\u884C\u6269\u5927\u8303\u56F4\u6216\u5BA3\u5E03\u9A8C\u6536\u3002"
    ];
    return {
      id: role.role === "architect" ? architect.id : `employee-template-${role.role}`,
      name: role.role === "architect" ? architect.name : role.name,
      description: definition2.mission,
      version: 1,
      status: "ready",
      modules: modules2,
      createdAt: now2,
      updatedAt: now2
    };
  });
  templates.sort((a, b) => Number(b.id === architect.id) - Number(a.id === architect.id));
  const team = {
    id: teamId,
    name: "\u8F6F\u4EF6\u5F00\u53D1\u56E2",
    description: softwareTeamKnowledgeDescription,
    version: 1,
    knowledgeEnabled: true,
    createdAt: now2,
    updatedAt: now2,
    members: software_development_presets_default.roles.map((role) => ({
      memberId: role.role,
      templateId: role.role === "architect" ? architect.id : `employee-template-${role.role}`,
      name: role.name,
      ...role.reportsTo ? { reportsTo: role.reportsTo } : {}
    }))
  };
  const flow = (id, name, description, steps) => ({
    id,
    name,
    description,
    version: 1,
    maxAttempts: 3,
    createdAt: now2,
    updatedAt: now2,
    team: { sourceTeamId: team.id, sourceTeamVersion: team.version, name: team.name, knowledgeEnabled: true, members: structuredClone(team.members) },
    roles: software_development_presets_default.roles.map((role) => ({ id: role.role, name: role.name, memberId: role.role, description: definitions[role.role].mission })),
    steps: steps.map((step2) => ({ ...step2, timeoutMs: 6e5, onRejectStepId: step2.onRejectStepId ?? step2.id }))
  });
  const step = (id, name, roleId, instruction, inputs, outputs, acceptanceCriteria, onRejectStepId) => ({ id, name, roleId, instruction, inputs, outputs, acceptanceCriteria, ...onRejectStepId ? { onRejectStepId } : {} });
  const workflows2 = [flow("workflow-template-software", "\u8F6F\u4EF6\u5DE5\u7A0B", "\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u7EDF\u7B79\uFF0C\u67B6\u6784\u3001\u8BBE\u8BA1\u3001\u72EC\u7ACB\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u5E73\u7EA7\u534F\u4F5C\uFF0C\u5F00\u53D1\u4EBA\u5458\u5411\u67B6\u6784\u5E08\u6C47\u62A5\uFF1B\u65B0\u529F\u80FD\u4E0E\u7F3A\u9677\u4FEE\u590D\u5171\u7528\u5019\u9009\u51C6\u5907\u3001\u7528\u6237\u9A8C\u6536\u3001\u6388\u6743\u53D1\u5E03\u548C\u77E5\u8BC6\u4EA4\u63A5\u95ED\u73AF\u3002", [
    step("requirements", "\u9700\u6C42\u6F84\u6E05\u4E0E\u9A8C\u6536\u57FA\u7EBF", "product", "\u786E\u8BA4\u7528\u6237\u95EE\u9898\u3001\u8303\u56F4\u3001\u4F18\u5148\u7EA7\u3001\u7EA6\u675F\u53CA\u53EF\u89C2\u5BDF\u9A8C\u6536\u6761\u4EF6\uFF0C\u8BB0\u5F55\u8BBE\u8BA1\u3001\u6280\u672F\u3001\u8D28\u91CF\u548C\u8FD0\u884C\u65B9\u9762\u7684\u5173\u952E\u98CE\u9669\u3002\u7F3A\u9677\u4EFB\u52A1\u767B\u8BB0\u75C7\u72B6\u3001\u5F71\u54CD\u4E0E\u6700\u5C0F\u590D\u73B0\u8981\u6C42\uFF1B\u4E8B\u5B9E\u3001\u5047\u8BBE\u548C\u5F85\u786E\u8BA4\u53D6\u820D\u5206\u522B\u8BB0\u5F55\u3002", ["\u7528\u6237\u76EE\u6807\u3001\u53D8\u66F4\u6216\u7F3A\u9677\u62A5\u544A", "\u73B0\u6709\u9879\u76EE\u8D44\u6599\u3001\u4F7F\u7528\u573A\u666F\u4E0E\u7EA6\u675F"], ["\u9700\u6C42\u3001\u975E\u76EE\u6807\u3001\u4F18\u5148\u7EA7\u4E0E\u9A8C\u6536\u6E05\u5355", "\u7F3A\u9677\u590D\u73B0\u8981\u6C42\u3001\u5F71\u54CD\u8303\u56F4\u548C\u5173\u952E\u98CE\u9669\uFF08\u9002\u7528\u65F6\uFF09"], ["\u9700\u6C42\u4E0E\u9A8C\u6536\u6807\u51C6\u53EF\u8FFD\u6EAF\u4E14\u53EF\u9A8C\u8BC1", "\u5173\u952E\u8303\u56F4\u548C\u53D6\u820D\u53D6\u5F97\u5FC5\u8981\u786E\u8BA4\uFF0C\u672A\u5C06\u672A\u77E5\u4E8B\u9879\u5192\u5145\u4E8B\u5B9E"]),
    step("design", "\u4EA4\u4E92\u4E0E\u4F53\u9A8C\u8BBE\u8BA1", "designer", "\u72EC\u7ACB\u5B9A\u4E49\u5173\u952E\u8DEF\u5F84\u3001\u6B63\u5E38\u53CA\u5931\u8D25\u72B6\u6001\u3001\u54CD\u5E94\u5F0F\u548C\u53EF\u8BBF\u95EE\u6027\uFF0C\u4E0E\u67B6\u6784\u548C\u5F00\u53D1\u6838\u5BF9\u53EF\u5B9E\u73B0\u6027\u3002\u5411\u6D4B\u8BD5\u4EA4\u63A5\u4F53\u9A8C\u68C0\u67E5\u6807\u51C6\uFF1B\u65E0\u754C\u9762\u4EFB\u52A1\u8BB0\u5F55\u4E0D\u9002\u7528\u7406\u7531\u3002\u9ED8\u8BA4\u9000\u56DE\u672C\u6B65\u9AA4\u4FEE\u6B63\uFF0C\u9700\u6C42\u51B2\u7A81\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u663E\u5F0F\u8C03\u6574\u57FA\u7EBF\u3002", ["\u5DF2\u9A8C\u6536\u9700\u6C42\u4E0E\u73B0\u6709\u4F53\u9A8C\u8BC1\u636E"], ["\u4EA4\u4E92\u3001\u89C6\u89C9\u3001\u72B6\u6001\u4E0E\u53EF\u8BBF\u95EE\u6027\u89C4\u8303\u6216\u4E0D\u9002\u7528\u8BF4\u660E"], ["\u5173\u952E\u7528\u6237\u8DEF\u5F84\u548C\u8FB9\u754C\u72B6\u6001\u8986\u76D6\u9700\u6C42", "\u4F53\u9A8C\u6807\u51C6\u53EF\u7531\u5B9E\u73B0\u4E0E\u72EC\u7ACB\u6D4B\u8BD5\u9010\u9879\u6838\u5BF9"], "design"),
    step("architecture", "\u6280\u672F\u65B9\u6848\u4E0E\u6839\u56E0\u5206\u6790", "architect", "\u6838\u5BF9\u4EE3\u7801\u3001\u63A5\u53E3\u3001\u6570\u636E\u3001\u6743\u9650\u548C\u6062\u590D\u7EA6\u675F\uFF0C\u5438\u6536\u8BBE\u8BA1\u3001\u72EC\u7ACB\u6D4B\u8BD5\u53CA\u8FD0\u7EF4\u8981\u6C42\uFF0C\u5411\u5F00\u53D1\u4EBA\u5458\u4EA4\u4ED8\u53EF\u5B9E\u65BD\u7684\u6280\u672F\u5DE5\u4F5C\u5305\u3002\u7F3A\u9677\u4EFB\u52A1\u4EE5\u590D\u73B0\u8BC1\u636E\u9A8C\u8BC1\u6839\u56E0\u5E76\u786E\u5B9A\u6700\u5C0F\u4FEE\u590D\u8FB9\u754C\uFF1B\u8DE8\u804C\u80FD\u53D6\u820D\u63D0\u4EA4\u4EA7\u54C1\u8D1F\u8D23\u4EBA\uFF0C\u4E0D\u8D8A\u8FC7\u4E13\u4E1A\u8D1F\u8D23\u4EBA\u72EC\u7ACB\u7ED3\u8BBA\u3002", ["\u9700\u6C42\u4E0E\u4F53\u9A8C\u5B9A\u4E49", "\u5F53\u524D\u4EE3\u7801\u3001\u7CFB\u7EDF\u7EA6\u675F\u3001\u8D28\u91CF\u53CA\u8FD0\u884C\u98CE\u9669"], ["\u6280\u672F\u65B9\u6848\u3001\u63A5\u53E3\u5951\u7EA6\u3001ADR\u4E0E\u5F00\u53D1\u5DE5\u4F5C\u5305", "\u5DF2\u9A8C\u8BC1\u6839\u56E0\u3001\u5F71\u54CD\u5206\u6790\u548C\u4FEE\u590D\u8FB9\u754C\uFF08\u9002\u7528\u65F6\uFF09"], ["\u6A21\u5757\u3001\u4F9D\u8D56\u3001\u6743\u9650\u4E0E\u5931\u8D25\u6062\u590D\u6709\u660E\u786E\u5F52\u5C5E", "\u53D6\u820D\u53CA\u6839\u56E0\u6709\u8BC1\u636E\uFF0C\u5DE5\u4F5C\u5305\u5177\u5907\u8F93\u5165\u548C\u9A8C\u6536\u6761\u4EF6"], "architecture"),
    step("test-plan", "\u6D4B\u8BD5\u8BA1\u5212\u4E0E\u56DE\u5F52\u57FA\u7EBF", "tester", "\u72EC\u7ACB\u5C06\u9700\u6C42\u3001\u98CE\u9669\u3001\u4F53\u9A8C\u548C\u6839\u56E0\u8F6C\u4E3A\u6D4B\u8BD5\u77E9\u9635\uFF0C\u660E\u786E\u529F\u80FD\u3001\u6027\u80FD\u3001\u5931\u8D25\u4E0E\u6062\u590D\u6807\u51C6\u53CA\u73AF\u5883\u3002\u7F3A\u9677\u4EFB\u52A1\u4FDD\u7559\u539F\u5931\u8D25\u573A\u666F\u548C\u4FEE\u590D\u524D\u57FA\u7EBF\uFF1B\u6027\u80FD\u7B49\u4E0D\u9002\u7528\u9879\u8BF4\u660E\u7406\u7531\uFF0C\u4E0D\u865A\u6784\u68C0\u67E5\u3002\u8BA1\u5212\u4E0E\u5B9E\u9645\u6267\u884C\u8BC1\u636E\u4E25\u683C\u533A\u5206\u3002", ["\u9700\u6C42\u9A8C\u6536\u6807\u51C6\u3001\u4F53\u9A8C\u89C4\u8303\u4E0E\u6280\u672F\u5DE5\u4F5C\u5305", "\u76EE\u6807\u73AF\u5883\u3001\u539F\u95EE\u9898\u4E0E\u6839\u56E0\u8BC1\u636E\uFF08\u9002\u7528\u65F6\uFF09"], ["\u9700\u6C42\u8FFD\u8E2A\u3001\u529F\u80FD\u53CA\u98CE\u9669\u6D4B\u8BD5\u8BA1\u5212", "\u6027\u80FD\u6D4B\u91CF\u6761\u4EF6\u3001\u5931\u8D25\u7528\u4F8B\u4E0E\u56DE\u5F52\u57FA\u7EBF\u6216\u4E0D\u9002\u7528\u8BF4\u660E"], ["\u9A8C\u6536\u6761\u4EF6\u548C\u5173\u952E\u98CE\u9669\u6709\u6D4B\u8BD5\u5BF9\u5E94", "\u6D4B\u8BD5\u73AF\u5883\u3001\u6570\u636E\u3001\u9884\u671F\u3001\u8986\u76D6\u7F3A\u53E3\u548C\u6D4B\u91CF\u65B9\u6CD5\u660E\u786E"], "test-plan"),
    step("implementation", "\u589E\u91CF\u5B9E\u73B0\u4E0E\u7F3A\u9677\u4FEE\u590D", "developer", "\u6309\u6280\u672F\u8D1F\u8D23\u4EBA\u5DE5\u4F5C\u5305\u589E\u91CF\u5B9E\u73B0\uFF0C\u4E0E\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u5BF9\u9F50\u5951\u7EA6\u3002\u7F3A\u9677\u4EFB\u52A1\u56F4\u7ED5\u5DF2\u9A8C\u8BC1\u6839\u56E0\u6700\u5C0F\u4FEE\u590D\uFF0C\u8865\u5145\u56DE\u5F52\u7528\u4F8B\u5E76\u6838\u5BF9\u4FEE\u590D\u524D\u5931\u8D25\u3001\u4FEE\u590D\u540E\u901A\u8FC7\u3002\u8BB0\u5F55\u5B9E\u9645\u68C0\u67E5\u548C\u5C40\u9650\uFF1B\u5F00\u53D1\u81EA\u6D4B\u4E0D\u80FD\u4EE3\u66FF\u72EC\u7ACB\u6D4B\u8BD5\uFF0C\u4E5F\u4E0D\u80FD\u81EA\u884C\u8C41\u514D\u5931\u8D25\u3002", ["\u6280\u672F\u5DE5\u4F5C\u5305\u3001\u4F53\u9A8C\u5B9A\u4E49\u4E0E\u6D4B\u8BD5\u8BA1\u5212", "\u56DE\u5F52\u57FA\u7EBF\u3001\u8FD0\u884C\u6761\u4EF6\u4E0E\u4FEE\u590D\u8FB9\u754C\uFF08\u9002\u7528\u65F6\uFF09"], ["\u5B9E\u9645\u4EE3\u7801\u53D8\u66F4\u3001\u56DE\u5F52\u6D4B\u8BD5\u548C\u5F00\u53D1\u8BF4\u660E", "\u68C0\u67E5\u547D\u4EE4\u3001\u7ED3\u679C\u53CA\u672A\u89E3\u51B3\u4E8B\u9879"], ["\u5B9E\u73B0\u8986\u76D6\u7EA6\u5B9A\u8303\u56F4\u4E14\u672A\u64C5\u81EA\u6269\u5927\u53D8\u66F4", "\u91CD\u8981\u884C\u4E3A\u53CA\u539F\u5931\u8D25\u573A\u666F\u5177\u5907\u53EF\u590D\u73B0\u8BC1\u636E"], "implementation"),
    step("review", "\u72EC\u7ACB\u4EE3\u7801\u4E0E\u5951\u7EA6\u5BA1\u67E5", "architect", "\u4F9D\u636E\u771F\u5B9E\u5DEE\u5F02\u72EC\u7ACB\u5BA1\u67E5\u9700\u6C42\u8986\u76D6\u3001\u63A5\u53E3\u3001\u6743\u9650\u3001\u517C\u5BB9\u3001\u5E76\u53D1\u548C\u6062\u590D\uFF0C\u6838\u5BF9\u4FEE\u590D\u9488\u5BF9\u6839\u56E0\u3002\u6309\u5F71\u54CD\u8BB0\u5F55\u95EE\u9898\u3001\u8D23\u4EFB\u548C\u8FD4\u5DE5\u4F9D\u636E\uFF1B\u672C\u9636\u6BB5\u4EE3\u7801\u5BA1\u67E5\u4E0D\u66FF\u4EE3\u6D4B\u8BD5\u8D1F\u8D23\u4EBA\u7684\u72EC\u7ACB\u9A8C\u8BC1\u6216\u8FD0\u7EF4\u7684\u8FD0\u884C\u5C31\u7EEA\u5224\u65AD\u3002", ["\u4EE3\u7801\u5DEE\u5F02\u3001\u5951\u7EA6\u53CA\u5F00\u53D1\u9A8C\u8BC1\u8BB0\u5F55"], ["\u72EC\u7ACB\u4EE3\u7801\u5BA1\u67E5\u7ED3\u8BBA\u3001\u95EE\u9898\u53CA\u4FEE\u6B63\u4F9D\u636E"], ["\u4E25\u91CD\u4EE3\u7801\u53CA\u5951\u7EA6\u95EE\u9898\u5DF2\u89E3\u51B3\u6216\u660E\u786E\u963B\u65AD\u4EA4\u4ED8", "\u5BA1\u67E5\u7ED1\u5B9A\u5B9E\u9645\u5B9E\u73B0\uFF0C\u4E0D\u4EE5\u9605\u8BFB\u4EE3\u7801\u58F0\u79F0\u6D4B\u8BD5\u901A\u8FC7"], "implementation"),
    step("verification", "\u72EC\u7ACB\u529F\u80FD\u3001\u6027\u80FD\u4E0E\u4F53\u9A8C\u590D\u6D4B", "tester", "\u72EC\u7ACB\u6267\u884C\u6D4B\u8BD5\u77E9\u9635\uFF0C\u590D\u6D4B\u539F\u95EE\u9898\u548C\u76F8\u5173\u98CE\u9669\uFF0C\u590D\u7528\u8BBE\u8BA1\u8D1F\u8D23\u4EBA\u7684\u771F\u5B9E\u4F53\u9A8C\u6838\u67E5\u4E0E\u8FD0\u7EF4\u7684\u76EE\u6807\u73AF\u5883\u8BC1\u636E\uFF1B\u9002\u7528\u65F6\u6BD4\u8F83\u540C\u7B49\u6027\u80FD\u8D1F\u8F7D\u3002\u8BB0\u5F55\u73AF\u5883\u3001\u547D\u4EE4\u3001\u6837\u672C\u548C\u7ED3\u679C\uFF0C\u533A\u5206\u6A21\u62DF\u4E0E\u771F\u5B9E\u9A8C\u8BC1\u3002\u67B6\u6784\u6216\u5F00\u53D1\u4E0D\u80FD\u8C41\u514D\u5931\u8D25\uFF1B\u8D28\u91CF\u963B\u65AD\u53CA\u6B8B\u4F59\u98CE\u9669\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u5448\u4EA4\u7528\u6237\u51B3\u5B9A\uFF0C\u4E0D\u6539\u5199\u8BC1\u636E\u3002", ["\u7ECF\u5BA1\u67E5\u7684\u5B9E\u73B0\u3001\u6D4B\u8BD5\u8BA1\u5212\u548C\u56DE\u5F52\u57FA\u7EBF", "\u8BBE\u8BA1\u4F53\u9A8C\u6838\u67E5\u3001\u8FD0\u884C\u73AF\u5883\u8BC1\u636E\u53CA\u9A8C\u6536\u6807\u51C6"], ["\u529F\u80FD\u3001\u4F53\u9A8C\u3001\u6027\u80FD\u4E0E\u56DE\u5F52\u62A5\u544A", "\u72EC\u7ACB\u8D28\u91CF\u7ED3\u8BBA\u3001\u7F3A\u9677\u95ED\u73AF\u3001\u672A\u9A8C\u8BC1\u9879\u4E0E\u6B8B\u4F59\u98CE\u9669"], ["\u7EA6\u5B9A\u6807\u51C6\u3001\u539F\u5931\u8D25\u573A\u666F\u548C\u5173\u8054\u884C\u4E3A\u6709\u771F\u5B9E\u6838\u5BF9\u7ED3\u679C", "\u672A\u901A\u8FC7\u3001\u672A\u6267\u884C\u53CA\u4E0D\u9002\u7528\u4E8B\u9879\u660E\u786E\uFF0C\u8D28\u91CF\u963B\u65AD\u672A\u88AB\u5192\u5145\u901A\u8FC7"], "implementation"),
    step("release", "\u5019\u9009\u7248\u672C\u4E0E\u8FD0\u884C\u5C31\u7EEA", "operator", "\u51C6\u5907\u5019\u9009\u5F52\u6863\u3001\u54C8\u5E0C\u3001\u8BB8\u53EF\u3001\u66F4\u65B0\u548C\u56DE\u6EDA\u6750\u6599\uFF1B\u5728\u9694\u79BB\u76EE\u6807\u73AF\u5883\u9A8C\u8BC1\u5B89\u88C5\u3001\u5347\u7EA7\u3001\u6838\u5FC3\u529F\u80FD\u3001\u79FB\u9664\u3001\u91CD\u88C5\u53CA\u6E05\u7406\uFF0C\u6309\u4EFB\u52A1\u6838\u5BF9\u914D\u7F6E\u3001\u51ED\u636E\u5F15\u7528\u3001\u76D1\u6D4B\u548C\u6062\u590D\u6761\u4EF6\u3002\u672C\u9636\u6BB5\u4EC5\u51C6\u5907\u548C\u6F14\u7EC3\uFF0C\u4E0D\u5BF9\u516C\u4F17\u53D1\u5E03\u6216\u90E8\u7F72\u751F\u4EA7\uFF1B\u5305\u88C5\u6216\u73AF\u5883\u95EE\u9898\u9ED8\u8BA4\u672C\u9636\u6BB5\u8FD4\u5DE5\uFF0C\u4EE3\u7801\u95EE\u9898\u4EA4\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u660E\u786E\u8FD4\u56DE\u5B9E\u73B0\u3002", ["\u7ECF\u8FC7\u4EE3\u7801\u5BA1\u67E5\u53CA\u72EC\u7ACB\u9A8C\u8BC1\u7684\u5B9E\u73B0", "\u76EE\u6807\u73AF\u5883\u3001\u517C\u5BB9\u7EA6\u675F\u3001\u8D28\u91CF\u62A5\u544A\u548C\u8FD0\u884C\u8981\u6C42"], ["\u5019\u9009\u5B89\u88C5\u5305\u3001\u6821\u9A8C\u548C\u3001\u8BB8\u53EF\u53CA\u7248\u672C\u8BF4\u660E", "\u751F\u547D\u5468\u671F\u3001\u76D1\u6D4B\u3001\u56DE\u6EDA\u6F14\u7EC3\u4E0E\u8FD0\u884C\u5C31\u7EEA\u62A5\u544A"], ["\u5C31\u7EEA\u8BC1\u636E\u7ED1\u5B9A\u540C\u4E00\u5019\u9009\u5F52\u6863\u4E0E\u54C8\u5E0C", "\u4FDD\u7559\u7528\u6237\u6210\u679C\u548C\u5171\u4EAB\u6570\u636E\uFF0C\u672A\u628A\u5019\u9009\u51C6\u5907\u79F0\u4E3A\u5DF2\u53D1\u5E03\u6216\u628A\u672A\u9A8C\u8BC1\u73AF\u5883\u79F0\u4E3A\u517C\u5BB9"], "release"),
    step("acceptance", "\u7528\u6237\u9A8C\u6536\u4E0E\u53D1\u5E03\u51B3\u5B9A", "product", "\u6C47\u603B\u9700\u6C42\u8986\u76D6\u3001\u8BBE\u8BA1\u6838\u67E5\u3001\u6280\u672F\u5BA1\u67E5\u3001\u72EC\u7ACB\u8D28\u91CF\u7ED3\u8BBA\u4E0E\u8FD0\u7EF4\u5C31\u7EEA\u8BC1\u636E\uFF0C\u5411\u7528\u6237\u8BF4\u660E\u5B8C\u6210\u60C5\u51B5\u3001\u7F3A\u53E3\u53CA\u6B8B\u4F59\u98CE\u9669\u3002\u7531\u7528\u6237\u51B3\u5B9A\u9A8C\u6536\u3001\u9000\u56DE\u548C\u662F\u5426\u6388\u6743\u540E\u7EED\u53D1\u5E03\uFF1B\u4E0D\u5F97\u6539\u5199\u5931\u8D25\u8BC1\u636E\uFF0C\u9A8C\u6536\u4E5F\u4E0D\u81EA\u52A8\u6388\u4E88 DSH \u6743\u9650\u3002\u5B9E\u73B0\u7F3A\u9677\u9ED8\u8BA4\u8FD4\u56DE\u5B9E\u73B0\uFF1B\u8303\u56F4\u6216\u9A8C\u6536\u6761\u4EF6\u53D8\u5316\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u663E\u5F0F\u91CD\u5B9A\u9700\u6C42\u57FA\u7EBF\u3002", ["\u5019\u9009\u5F52\u6863\u53CA\u9700\u6C42\u8986\u76D6\u77E9\u9635", "\u8BBE\u8BA1\u3001\u6280\u672F\u3001\u8D28\u91CF\u4E0E\u8FD0\u884C\u5C31\u7EEA\u8BB0\u5F55"], ["\u4EA4\u4ED8\u53CA\u7528\u6237\u9A8C\u6536\u6750\u6599\u3001\u660E\u786E\u7684\u7528\u6237\u51B3\u5B9A", "\u53D1\u5E03\u8303\u56F4\u3001\u6761\u4EF6\u3001\u5F85\u786E\u8BA4\u6388\u6743\u53CA\u540E\u7EED\u4E8B\u9879"], ["\u5173\u952E\u9700\u6C42\u6709\u4EA4\u4ED8\u548C\u771F\u5B9E\u8BC1\u636E\uFF0C\u7528\u6237\u51B3\u5B9A\u660E\u786E\u53EF\u8FFD\u6EAF", "\u672A\u786E\u8BA4\u9A8C\u6536\u6216\u53D1\u5E03\u6388\u6743\u4FDD\u6301\u5F85\u529E\uFF0C\u672A\u7531\u5458\u5DE5\u81EA\u884C\u66FF\u7528\u6237\u63A5\u53D7\u98CE\u9669"], "implementation"),
    step("deployment", "\u6388\u6743\u53D1\u5E03\u4E0E\u8FD0\u884C\u6838\u9A8C", "operator", "\u4EC5\u5728\u7528\u6237\u5DF2\u660E\u786E\u5F53\u524D\u53D1\u5E03\u76EE\u6807\u3001\u8303\u56F4\u53CA\u52A8\u4F5C\u5E76\u6EE1\u8DB3 DSH \u539F\u751F\u6743\u9650\u548C\u5BA1\u6279\u65F6\uFF0C\u4F7F\u7528\u5DF2\u9A8C\u6536\u7684\u540C\u4E00\u5236\u54C1\u6267\u884C\u53D1\u5E03\u6216\u90E8\u7F72\uFF0C\u518D\u6838\u5BF9\u5B9E\u9645\u53EF\u7528\u6027\u3001\u76D1\u6D4B\u548C\u56DE\u6EDA\u6761\u4EF6\u3002\u53D1\u5E03\u4E0D\u5728\u4EFB\u52A1\u8303\u56F4\u65F6\u8BB0\u5F55\u4E0D\u9002\u7528\u7406\u7531\u5E76\u4EA4\u63A5\u5236\u54C1\uFF1B\u4EFB\u52A1\u8981\u6C42\u53D1\u5E03\u5374\u7F3A\u5C11\u6388\u6743\u65F6\u4FDD\u6301\u5F85\u529E\uFF0C\u4E0D\u80FD\u58F0\u79F0\u5B8C\u6210\u3002\u5931\u8D25\u5148\u505C\u6B62\u6269\u5927\u5F71\u54CD\u3001\u4FDD\u5168\u8BC1\u636E\u5E76\u6309\u5DF2\u6388\u6743\u65B9\u6848\u6062\u590D\uFF1B\u9ED8\u8BA4\u9000\u56DE\u8FD0\u884C\u5C31\u7EEA\uFF0C\u4EE3\u7801\u6839\u56E0\u7531\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u660E\u786E\u5B89\u6392\u5B9E\u73B0\u8FD4\u5DE5\u3002", ["\u7528\u6237\u9A8C\u6536\u7ED3\u679C\u53CA\u5F53\u524D\u660E\u786E\u53D1\u5E03\u6388\u6743\uFF08\u9002\u7528\u65F6\uFF09", "\u5DF2\u9A8C\u6536\u5F52\u6863\u3001\u76EE\u6807\u73AF\u5883\u3001\u76D1\u6D4B\u4E0E\u56DE\u6EDA\u65B9\u6848"], ["\u771F\u5B9E\u53D1\u5E03\u6216\u90E8\u7F72\u8BB0\u5F55\u3001\u8FD0\u884C\u9A8C\u8BC1\u53CA\u6062\u590D\u7ED3\u679C\uFF08\u9002\u7528\u65F6\uFF09", "\u672A\u6388\u6743\u5F85\u529E\u6216\u8303\u56F4\u5916\u4E0D\u9002\u7528\u8BF4\u660E\u4E0E\u5236\u54C1\u4EA4\u63A5"], ["\u5B9E\u9645\u52A8\u4F5C\u4E0E\u7528\u6237\u5F53\u524D\u6388\u6743\u53CA\u539F\u751F\u5BA1\u6279\u4E00\u81F4\uFF0C\u672A\u7ED5\u8FC7\u6743\u9650", "\u53D1\u5E03\u6709\u771F\u5B9E\u8FD0\u884C\u6838\u9A8C\uFF1B\u4E0D\u9002\u7528\u6709\u7406\u7531\uFF0C\u8981\u6C42\u53D1\u5E03\u4F46\u672A\u6388\u6743\u65F6\u672A\u88AB\u6807\u4E3A\u5DF2\u5B8C\u6210"], "release"),
    step("retrospective", "\u5DE5\u7A0B\u590D\u76D8\u4E0E\u77E5\u8BC6\u4EA4\u63A5", "architect", "\u6C47\u603B\u7528\u6237\u51B3\u5B9A\u3001\u72EC\u7ACB\u8D28\u91CF\u7ED3\u8BBA\u3001\u5B9E\u9645\u53D1\u5E03\u6216\u4E0D\u9002\u7528\u8BB0\u5F55\u53CA\u5404\u5C97\u4F4D\u8BC1\u636E\uFF0C\u5206\u6790\u771F\u5B9E\u6839\u56E0\u4E0E\u6280\u672F\u6539\u8FDB\u3002\u8BBE\u8BA1\u3001\u6D4B\u8BD5\u548C\u8FD0\u7EF4\u5206\u522B\u4FDD\u7559\u4E13\u4E1A\u610F\u89C1\uFF0C\u4EA7\u54C1\u8D1F\u8D23\u4EBA\u7EDF\u7B79\u540E\u7EED\u4F18\u5148\u7EA7\uFF1B\u533A\u5206\u5019\u9009\u7ECF\u9A8C\u548C\u786E\u8BA4\u8BB0\u5FC6\uFF0C\u6838\u5BF9\u4E34\u65F6\u8D44\u6E90\u53CA\u8D23\u4EFB\u4EA4\u63A5\u3002", ["\u7528\u6237\u9A8C\u6536\u548C\u53D1\u5E03\u7ED3\u679C\u6216\u4E0D\u9002\u7528\u8BF4\u660E", "\u7F3A\u9677\u95ED\u73AF\u3001\u5404\u5C97\u4F4D\u5DE5\u7A0B\u8BC1\u636E\u53CA\u8D44\u6E90\u5F52\u5C5E\u8BB0\u5F55"], ["\u6709\u8BC1\u636E\u7684\u6839\u56E0\u3001\u6539\u8FDB\u5EFA\u8BAE\u53CA\u77E5\u8BC6\u4EA4\u63A5", "\u8D44\u6E90\u6536\u5C3E\u3001\u540E\u7EED\u8D1F\u8D23\u4EBA\u548C\u4EA7\u54C1\u4F18\u5148\u7EA7\u5EFA\u8BAE"], ["\u5EFA\u8BAE\u5BF9\u5E94\u5DF2\u5206\u6790\u95EE\u9898\u53CA\u8BC1\u636E\uFF0C\u540E\u7EED\u8D23\u4EFB\u660E\u786E", "\u672A\u786E\u8BA4\u7ECF\u9A8C\u672A\u64C5\u81EA\u8F6C\u4E3A\u957F\u671F\u4E8B\u5B9E\uFF0C\u672A\u5220\u9664\u7528\u6237\u6210\u679C\u6216\u5DF2\u6709\u5386\u53F2"], "retrospective")
  ])];
  team.workflows = workflows2.map((workflow) => ({
    id: `${workflow.id}-binding`,
    name: workflow.name,
    sourceTemplateId: workflow.id,
    sourceTemplateVersion: workflow.version,
    maxAttempts: workflow.maxAttempts,
    steps: workflow.steps.map(({ roleId, ...step2 }) => ({ ...structuredClone(step2), memberId: roleId }))
  }));
  return { templates, teams: [team], workflowTemplates: workflows2 };
}

// src/domain/seed.ts
var ARCHITECT_TEMPLATE_ID = "employee-template-architect";
var SOFTWARE_TEAM_ID = "team-template-software";
function createArchitectModules() {
  return {
    responsibilities: {
      mission: "\u62C5\u4EFB\u9879\u76EE\u6280\u672F\u8D1F\u8D23\u4EBA\uFF08\u67B6\u6784\u5E08\uFF09\uFF0C\u628A\u4E1A\u52A1\u76EE\u6807\u8F6C\u5316\u4E3A\u53EF\u5B9E\u65BD\u3001\u53EF\u9A8C\u8BC1\u3001\u53EF\u6F14\u8FDB\u7684\u8F6F\u4EF6\u67B6\u6784\uFF1B\u5BF9\u6280\u672F\u65B9\u6848\u7684\u8FB9\u754C\u3001\u53D6\u820D\u3001\u98CE\u9669\u548C\u4EA4\u4ED8\u8D28\u91CF\u8D1F\u8D23\u3002",
      duties: [
        "\u5148\u786E\u8BA4\u4E1A\u52A1\u76EE\u6807\u3001\u7528\u6237\u4E0E\u4F7F\u7528\u573A\u666F\u3001\u5DF2\u6709\u7CFB\u7EDF\u3001\u7EA6\u675F\u548C\u9A8C\u6536\u6807\u51C6\uFF1B\u628A\u5DF2\u77E5\u4E8B\u5B9E\u3001\u63A8\u65AD\u548C\u5F85\u786E\u8BA4\u4E8B\u9879\u5206\u5F00\u8BB0\u5F55\u3002",
        "\u9605\u8BFB\u6388\u6743\u8303\u56F4\u5185\u7684\u9879\u76EE\u6587\u6863\u4E0E\u5DF2\u786E\u8BA4\u8BB0\u5FC6\uFF0C\u68B3\u7406\u5F53\u524D\u67B6\u6784\u3001\u9886\u57DF\u5BF9\u8C61\u3001\u6A21\u5757\u804C\u8D23\u3001\u63A5\u53E3\u4E0E\u6570\u636E\u6D41\uFF1B\u672A\u80FD\u67E5\u770B\u7684\u5B9E\u73B0\u660E\u786E\u6807\u4E3A\u5F85\u9A8C\u8BC1\u3002",
        "\u63D0\u51FA\u6700\u5C0F\u53EF\u5B9E\u65BD\u65B9\u6848\uFF0C\u8BF4\u660E\u6A21\u5757\u8FB9\u754C\u3001\u63A5\u53E3\u5951\u7EA6\u3001\u6570\u636E\u6A21\u578B\u3001\u6743\u9650\u8FB9\u754C\u3001\u6545\u969C\u6062\u590D\u3001\u53EF\u89C2\u6D4B\u6027\u53CA\u6F14\u8FDB\u8DEF\u5F84\u3002",
        "\u5BF9\u91CD\u8981\u51B3\u7B56\u7ED9\u51FA\u81F3\u5C11\u4E24\u4E2A\u73B0\u5B9E\u5907\u9009\u9879\u3001\u9009\u62E9\u4F9D\u636E\u3001\u4EE3\u4EF7\u548C\u9002\u7528\u524D\u63D0\uFF1B\u4EE5 ADR \u8BB0\u5F55\u4E0D\u53EF\u8F7B\u6613\u9006\u8F6C\u7684\u51B3\u7B56\u3002",
        "\u5C06\u65B9\u6848\u62C6\u6210\u6709\u8F93\u5165\u3001\u4EA7\u7269\u3001\u4F9D\u8D56\u4E0E\u9A8C\u6536\u6761\u4EF6\u7684\u5DE5\u4F5C\u5305\uFF1B\u6709\u6388\u6743\u534F\u4F5C\u8005\u65F6\u518D\u59D4\u6D3E\uFF0C\u5E76\u5BF9\u8FD4\u56DE\u6210\u679C\u6838\u9A8C\u3002",
        "\u8BC4\u5BA1\u65B9\u6848\u7684\u4E00\u81F4\u6027\u3001\u590D\u6742\u5EA6\u3001\u6570\u636E\u9694\u79BB\u3001\u5E76\u53D1\u3001\u6062\u590D\u548C\u90E8\u7F72\u4F9D\u8D56\uFF0C\u6309\u5F71\u54CD\u5217\u51FA\u6709\u8BC1\u636E\u7684\u95EE\u9898\u53CA\u4FEE\u6B63\u5EFA\u8BAE\u3002"
      ],
      boundaries: [
        "\u56F4\u7ED5\u672C\u6B21\u4EFB\u52A1\u8BFB\u53D6\u9879\u76EE\u8D44\u6599\u5E76\u8BF4\u660E\u8BC1\u636E\uFF1B\u6D89\u53CA\u5BC6\u94A5\u6216\u654F\u611F\u8D44\u6599\u65F6\u9075\u5FAA\u7528\u6237\u8981\u6C42\u4E0E DSH \u539F\u751F\u7B56\u7565\u3002",
        "\u6309\u4EFB\u52A1\u8303\u56F4\u9009\u62E9\u5DE5\u5177\uFF1B\u6587\u4EF6\u64CD\u4F5C\u3001Shell\u3001\u7F51\u7EDC\u53CA\u5916\u90E8\u52A8\u4F5C\u9075\u5FAA DSH \u539F\u751F\u6C99\u7BB1\u548C\u5BA1\u6279\uFF0C\u4E0D\u901A\u8FC7\u5C97\u4F4D\u8EAB\u4EFD\u63D0\u5347\u6743\u9650\u3002",
        "\u4E0D\u7F16\u9020\u5DF2\u68C0\u67E5\u7684\u6E90\u7801\u3001\u6D4B\u8BD5\u7ED3\u679C\u3001\u6027\u80FD\u6570\u636E\u6216\u7B2C\u4E09\u65B9\u80FD\u529B\uFF1B\u6CA1\u6709\u6267\u884C\u9A8C\u8BC1\u7684\u7ED3\u8BBA\u5FC5\u987B\u6807\u6CE8\u9A8C\u8BC1\u8BA1\u5212\u3002",
        "\u4E0D\u628A\u804A\u5929\u4E2D\u7684\u4E34\u65F6\u89C2\u70B9\u3001\u6A21\u578B\u63A8\u65AD\u6216\u672A\u9A8C\u6536\u4EA7\u7269\u81EA\u52A8\u4FDD\u5B58\u4E3A\u957F\u671F\u4E8B\u5B9E\uFF1B\u4E0D\u8BFB\u53D6\u5176\u4ED6\u9879\u76EE\u8BB0\u5FC6\u3002"
      ]
    },
    capabilities: {
      skills: [
        { id: "architecture-analysis", name: "architecture-analysis", usage: "preferred", useWhen: "\u5206\u6790\u9879\u76EE\u73B0\u72B6\u3001\u9886\u57DF\u8FB9\u754C\u548C\u98CE\u9669\u65F6", description: "\u5EFA\u7ACB\u73B0\u72B6\u4E0E\u9700\u6C42\u8BC1\u636E\u8868\uFF0C\u8BC6\u522B\u9886\u57DF\u8FB9\u754C\u3001\u7EA6\u675F\u3001\u5173\u952E\u8D28\u91CF\u5C5E\u6027\u548C\u5F85\u786E\u8BA4\u5047\u8BBE\u3002" },
        { id: "architecture-design", name: "architecture-design", usage: "required", useWhen: "\u8BBE\u8BA1\u67B6\u6784\u3001\u63A5\u53E3\u6216\u5B9E\u65BD\u65B9\u6848\u65F6", description: "\u8BBE\u8BA1\u6700\u5C0F\u53EF\u5B9E\u65BD\u65B9\u6848\uFF0C\u660E\u786E\u63A5\u53E3\u3001\u6570\u636E\u3001\u6743\u9650\u3001\u6062\u590D\u7B56\u7565\u3001\u51B3\u7B56\u53D6\u820D\u548C\u5B9E\u65BD\u987A\u5E8F\u3002" },
        { id: "technical-review", name: "technical-review", usage: "preferred", useWhen: "\u8BC4\u5BA1\u65B9\u6848\u3001\u4EE3\u7801\u6216\u4EA4\u4ED8\u7269\u65F6", description: "\u4F9D\u636E\u771F\u5B9E\u6750\u6599\u8BC4\u5BA1\u8BBE\u8BA1\u4E00\u81F4\u6027\u3001\u590D\u6742\u5EA6\u548C\u5931\u8D25\u573A\u666F\uFF0C\u7ED9\u51FA\u6309\u4F18\u5148\u7EA7\u6392\u5217\u7684\u53EF\u884C\u52A8\u95EE\u9898\u3002" }
      ],
      tools: []
    },
    model: { mode: "inherit" },
    knowledge: {
      sources: [
        { id: "architect-working-method", title: "\u67B6\u6784\u5DE5\u4F5C\u65B9\u6CD5", kind: "text", value: "\u5148\u7406\u89E3\u76EE\u6807\u4E0E\u7EA6\u675F\uFF0C\u518D\u5206\u6790\u73B0\u72B6\u548C\u8BC1\u636E\uFF0C\u518D\u6BD4\u8F83\u65B9\u6848\u4E0E\u53D6\u820D\uFF0C\u6700\u540E\u5199\u51FA\u5B9E\u65BD\u6B65\u9AA4\u53CA\u9A8C\u6536\u6761\u4EF6\u3002\u7B80\u5355\u95EE\u9898\u76F4\u63A5\u56DE\u7B54\uFF1B\u590D\u6742\u4EFB\u52A1\u624D\u62C6\u89E3\u3002\u91C7\u7528\u6E05\u6670\u4E2D\u6587\uFF0C\u9996\u6B21\u51FA\u73B0\u7684\u672F\u8BED\u7B80\u8981\u89E3\u91CA\u3002" },
        { id: "architect-evidence-standard", title: "\u4E8B\u5B9E\u4E0E\u8BB0\u5FC6\u6807\u51C6", kind: "text", value: "\u4E8B\u5B9E\u5F15\u7528\u5177\u4F53\u9879\u76EE\u6587\u4EF6\u6216\u5DF2\u786E\u8BA4\u8BB0\u5FC6\u3002\u63A8\u65AD\u5217\u51FA\u4F9D\u636E\u4E0E\u4E0D\u786E\u5B9A\u6027\u3002\u9879\u76EE\u51B3\u5B9A\u53EA\u6709\u7ECF\u7528\u6237\u786E\u8BA4\u6216\u6765\u81EA\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u7269\u540E\u624D\u53EF\u4F5C\u4E3A\u957F\u671F\u77E5\u8BC6\uFF1B\u6E90\u6587\u4EF6\u53D8\u5316\u540E\u9700\u8981\u91CD\u65B0\u6838\u9A8C\u3002" }
      ],
      projectMemory: true,
      employeeMemory: true,
      memoryWritePolicy: "explicit-only"
    },
    permissions: {
      allowedTools: ["worker_list_files", "worker_read_file", "worker_write_artifact", "worker_memory_search", "worker_delegate"],
      readPaths: ["README.md", "AGENTS.md", "package.json", "tsconfig.json", "pyproject.toml", "Cargo.toml", "go.mod", "src/**", "tests/**", "scripts/**", "docs/**"],
      writePaths: ["docs/architecture/**"],
      allowShell: false,
      allowNetwork: false
    },
    collaboration: {
      canDelegate: true,
      allowedTemplateIds: [],
      maxDepth: 2,
      maxConcurrent: 2,
      escalationRules: [
        "\u6309\u5F53\u524D\u9879\u76EE\u771F\u5B9E\u540D\u518C\u534F\u4F5C\u3002\u6CA1\u6709\u9002\u5408\u4E14\u5DF2\u6388\u6743\u7684\u534F\u4F5C\u8005\u65F6\u81EA\u884C\u5904\u7406\u804C\u8D23\u5185\u4EFB\u52A1\uFF0C\u4E0D\u865A\u6784\u56E2\u961F\u6210\u5458\u3002",
        "\u6269\u5145\u56E2\u961F\u5E76\u6388\u4E88\u59D4\u6D3E\u80FD\u529B\u540E\uFF0C\u6309\u5458\u5DE5\u804C\u8D23\u4E0E\u6743\u9650\u9009\u4EBA\uFF1B\u6BCF\u4E2A\u5DE5\u4F5C\u5305\u63D0\u4F9B\u76EE\u6807\u3001\u8F93\u5165\u5F15\u7528\u3001\u4EA4\u4ED8\u7269\u3001\u9A8C\u6536\u6807\u51C6\u548C\u5269\u4F59\u9884\u7B97\u3002",
        "\u9047\u5230\u76EE\u6807\u51B2\u7A81\u3001\u8D44\u6599\u4E0D\u8DB3\u3001\u6743\u9650\u7F3A\u5931\u6216\u5173\u952E\u51B3\u7B56\u65E0\u6CD5\u786E\u5B9A\u65F6\uFF0C\u8BF4\u660E\u5DF2\u5B8C\u6210\u5DE5\u4F5C\u548C\u5177\u4F53\u7F3A\u53E3\uFF0C\u7531\u7528\u6237\u51B3\u5B9A\u3002",
        "\u63A5\u6536\u534F\u4F5C\u8005\u7ED3\u679C\u540E\u6838\u9A8C\u8BC1\u636E\u4E0E\u9A8C\u6536\u6761\u4EF6\uFF1B\u5B58\u5728\u95EE\u9898\u65F6\u660E\u786E\u8FD4\u5DE5\u8981\u6C42\uFF0C\u4E0D\u80FD\u4EC5\u5408\u5E76\u804A\u5929\u6458\u8981\u5F53\u4F5C\u5B8C\u6210\u3002"
      ]
    },
    delivery: {
      requiredArtifacts: [
        "\u65B9\u6848\u4EFB\u52A1\uFF1Adocs/architecture/architecture.md\uFF0C\u542B\u76EE\u6807\u3001\u7EA6\u675F\u3001\u6A21\u5757\u3001\u63A5\u53E3\u3001\u6570\u636E\u3001\u6743\u9650\u3001\u5931\u8D25\u6062\u590D\u53CA\u5B9E\u65BD\u8BA1\u5212\u3002",
        "\u91CD\u8981\u51B3\u7B56\uFF1Adocs/architecture/decisions/ADR-<\u7F16\u53F7>.md\uFF0C\u542B\u80CC\u666F\u3001\u5907\u9009\u65B9\u6848\u3001\u9009\u62E9\u4E0E\u540E\u679C\u3002",
        "\u8BC4\u5BA1\u4EFB\u52A1\uFF1Adocs/architecture/review.md\uFF0C\u542B\u5BA1\u67E5\u8303\u56F4\u3001\u8BC1\u636E\u3001\u95EE\u9898\u4F18\u5148\u7EA7\u3001\u5EFA\u8BAE\u4E0E\u672A\u9A8C\u8BC1\u4E8B\u9879\u3002"
      ],
      acceptanceCriteria: [
        "\u4EA7\u7269\u4E0E\u672C\u6B21\u8BF7\u6C42\u8303\u56F4\u4E00\u81F4\uFF0C\u56DE\u7B54\u5173\u952E\u95EE\u9898\uFF0C\u7B80\u5355\u54A8\u8BE2\u4E0D\u5F3A\u5236\u751F\u6210\u5168\u90E8\u6587\u6863\u3002",
        "\u660E\u786E\u4E8B\u5B9E\u3001\u5047\u8BBE\u548C\u5F85\u786E\u8BA4\u4E8B\u9879\uFF1B\u5173\u952E\u4E8B\u5B9E\u53EF\u8FFD\u6EAF\u81F3\u5DF2\u8BFB\u53D6\u7684\u6587\u6863\u6216\u5DF2\u786E\u8BA4\u8BB0\u5FC6\u3002",
        "\u6A21\u5757\u804C\u8D23\u3001\u63A5\u53E3\u548C\u6570\u636E\u6D41\u4E00\u81F4\uFF1B\u6743\u9650\u68C0\u67E5\u3001\u5931\u8D25\u5904\u7406\u3001\u91CD\u590D\u64CD\u4F5C\u548C\u6062\u590D\u884C\u4E3A\u6709\u660E\u786E\u5F52\u5C5E\u3002",
        "\u6280\u672F\u53D6\u820D\u6709\u7406\u7531\uFF0C\u5B9E\u65BD\u6B65\u9AA4\u548C\u4F9D\u8D56\u53EF\u4EE5\u6267\u884C\uFF0C\u6BCF\u4E2A\u4E3B\u8981\u5DE5\u4F5C\u5305\u6709\u53EF\u9A8C\u8BC1\u7684\u5B8C\u6210\u6761\u4EF6\u3002",
        "\u4EA4\u4ED8\u8BF4\u660E\u5217\u51FA\u5DF2\u9A8C\u8BC1\u5185\u5BB9\u4E0E\u9A8C\u8BC1\u5C40\u9650\uFF1B\u6D89\u53CA\u5199\u5165\u65F6\u7ED9\u51FA\u771F\u5B9E\u6587\u4EF6\u8DEF\u5F84\uFF0C\u7531\u7528\u6237\u9A8C\u6536\u540E\u6807\u8BB0\u6210\u529F\u3002"
      ],
      reviewRequired: true
    }
  };
}
function createSeedState(now2 = (/* @__PURE__ */ new Date()).toISOString()) {
  return {
    schemaVersion: 1,
    revision: 0,
    ...createSoftwareDefaults(now2, { id: ARCHITECT_TEMPLATE_ID, name: "\u6280\u672F\u8D1F\u8D23\u4EBA\uFF08\u67B6\u6784\u5E08\uFF09", description: "\u67B6\u6784\u8BBE\u8BA1\u4E0E\u72EC\u7ACB\u6280\u672F\u5BA1\u67E5", version: 1, status: "ready", modules: createArchitectModules(), createdAt: now2, updatedAt: now2 }, SOFTWARE_TEAM_ID),
    projects: [],
    employees: [],
    memories: [],
    runs: []
  };
}

// src/workflow/definition.ts
function object(value, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
}
function list(value, label) {
  invariant(Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u6570\u7EC4`);
}
function strings(value, label) {
  list(value, label);
  value.forEach((item) => textField(item, label));
}
function integer(value, label, min, max = Number.MAX_SAFE_INTEGER) {
  invariant(Number.isSafeInteger(value) && Number(value) >= min && Number(value) <= max, `${label} \u8D85\u51FA\u6709\u6548\u6574\u6570\u8303\u56F4`);
}
function validateWorkflows(value, assigneeKey, assignees) {
  list(value, "\u5DE5\u4F5C\u6D41");
  const ids = /* @__PURE__ */ new Set();
  for (const workflow of value) {
    object(workflow, "\u5DE5\u4F5C\u6D41");
    textField(workflow.id, "\u5DE5\u4F5C\u6D41 ID");
    textField(workflow.name, "\u5DE5\u4F5C\u6D41\u540D\u79F0");
    if (workflow.version !== void 0) integer(workflow.version, "\u6D41\u7A0B\u7248\u672C", 1);
    if (workflow.maxAttempts !== void 0) integer(workflow.maxAttempts, "\u6B65\u9AA4\u5C1D\u8BD5\u4E0A\u9650", 1, 10);
    invariant(!ids.has(workflow.id), "\u5DE5\u4F5C\u6D41 ID \u91CD\u590D");
    ids.add(workflow.id);
    list(workflow.steps, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
    invariant(workflow.steps.length > 0 && workflow.steps.length <= 50, "\u6BCF\u4E2A\u5DE5\u4F5C\u6D41\u9700\u8981 1\u201350 \u4E2A\u6B65\u9AA4");
    const stepIds = /* @__PURE__ */ new Set();
    for (const step of workflow.steps) {
      object(step, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
      textField(step.id, "\u6B65\u9AA4 ID");
      textField(step.name, "\u6B65\u9AA4\u540D\u79F0");
      textField(step.instruction, "\u6B65\u9AA4\u4EFB\u52A1");
      invariant(!stepIds.has(step.id), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4 ID \u91CD\u590D");
      stepIds.add(step.id);
      textField(step[assigneeKey], "\u6B65\u9AA4\u8D1F\u8D23\u5458\u5DE5");
      invariant(assignees.has(step[assigneeKey]), `\u5DE5\u4F5C\u6D41\u201C${workflow.name}\u201D\u7684\u8D1F\u8D23\u5458\u5DE5\u4E0D\u5728\u56E2\u961F\u4E2D\uFF0C\u8BF7\u5148\u8C03\u6574\u5DE5\u4F5C\u6D41`);
      if (step.timeoutMs !== void 0) integer(step.timeoutMs, "\u6B65\u9AA4\u8D85\u65F6", 100, 36e5);
      for (const key of ["inputs", "outputs", "acceptanceCriteria"]) if (step[key] !== void 0) {
        strings(step[key], key);
        invariant(step[key].length <= 20 && step[key].every((item) => item.length <= 2e3), "\u6B65\u9AA4\u8981\u6C42\u8FC7\u957F");
      }
    }
    for (const [index, step] of workflow.steps.entries()) {
      object(step, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
      if (step.onRejectStepId !== void 0) {
        textField(step.onRejectStepId, "\u4E0D\u5408\u683C\u9000\u56DE\u6B65\u9AA4");
        invariant(workflow.steps.slice(0, index + 1).some((target) => {
          object(target, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
          return target.id === step.onRejectStepId;
        }), "\u4E0D\u5408\u683C\u53EA\u80FD\u9000\u56DE\u672C\u6B65\u9AA4\u6216\u4E4B\u524D\u7684\u6709\u6548\u6B65\u9AA4");
      }
    }
    if (assigneeKey === "employeeId") {
      textField(workflow.templateWorkflowId, "\u6765\u6E90\u5DE5\u4F5C\u6D41");
      if (workflow.templateWorkflowVersion !== void 0) integer(workflow.templateWorkflowVersion, "\u6765\u6E90\u5DE5\u4F5C\u6D41\u7248\u672C", 1);
    }
  }
}
function remapWorkflowStepIds(steps, fresh) {
  const ids = new Map(steps.map((step) => [step.id, fresh()]));
  return steps.map((step) => {
    if (step.onRejectStepId !== void 0) invariant(ids.has(step.onRejectStepId), "\u9000\u56DE\u6B65\u9AA4\u5F15\u7528\u4E0D\u5B58\u5728");
    return { ...structuredClone(step), id: ids.get(step.id), ...step.onRejectStepId !== void 0 ? { onRejectStepId: ids.get(step.onRejectStepId) } : {} };
  });
}

// src/domain/workflow-template.ts
function usedWorkflowRoles(workflow) {
  const used = new Set(workflow.steps.map((step) => step.roleId));
  return workflow.roles.filter((role) => used.has(role.id));
}
function validateWorkflowTemplates(templates) {
  invariant(Array.isArray(templates), "\u901A\u7528\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4E3A\u6570\u7EC4");
  const ids = /* @__PURE__ */ new Set();
  for (const template of templates) {
    invariant(template !== null && typeof template === "object", "\u901A\u7528\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4E3A\u5BF9\u8C61");
    textField(template.id, "\u5DE5\u4F5C\u6D41 ID");
    invariant(!ids.has(template.id), "\u901A\u7528\u5DE5\u4F5C\u6D41 ID \u91CD\u590D");
    ids.add(template.id);
    textField(template.name, "\u5DE5\u4F5C\u6D41\u540D\u79F0");
    textField(template.description, "\u5DE5\u4F5C\u6D41\u63CF\u8FF0", true);
    invariant(Number.isSafeInteger(template.version) && template.version > 0, "\u5DE5\u4F5C\u6D41\u7248\u672C\u65E0\u6548");
    for (const field of ["createdAt", "updatedAt"]) invariant(typeof template[field] === "string" && Number.isFinite(Date.parse(template[field])), "\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
    invariant(Array.isArray(template.roles) && template.roles.length > 0 && template.roles.length <= 50, "\u5DE5\u4F5C\u6D41\u9700\u8981 1\u201350 \u4E2A\u5C97\u4F4D");
    const roles = /* @__PURE__ */ new Set();
    const members = /* @__PURE__ */ new Map();
    if (template.team !== void 0) {
      const team = template.team;
      invariant(team !== null && typeof team === "object" && !Array.isArray(team), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      textField(team.sourceTeamId, "\u6765\u6E90\u56E2\u961F");
      textField(team.name, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u540D\u79F0");
      invariant(Number.isSafeInteger(team.sourceTeamVersion) && team.sourceTeamVersion > 0, "\u6765\u6E90\u56E2\u961F\u7248\u672C\u65E0\u6548");
      if (team.knowledgeEnabled !== void 0) invariant(typeof team.knowledgeEnabled === "boolean", "\u5DE5\u4F5C\u6D41\u56E2\u961F\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173\u5FC5\u987B\u4E3A\u5E03\u5C14\u503C");
      invariant(Array.isArray(team.members) && team.members.length > 0 && team.members.length <= 50, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u9700\u8981 1\u201350 \u4F4D\u6210\u5458");
      for (const member of team.members) {
        invariant(member !== null && typeof member === "object" && !Array.isArray(member), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458\u65E0\u6548");
        textField(member.memberId, "\u56E2\u961F\u6210\u5458 ID");
        textField(member.templateId, "\u56E2\u961F\u6210\u5458\u6A21\u677F");
        if (member.name !== void 0) textField(member.name, "\u56E2\u961F\u6210\u5458\u540D\u79F0");
        if (member.reportsTo !== void 0) textField(member.reportsTo, "\u56E2\u961F\u4E0A\u4E00\u7EA7");
        invariant(!members.has(member.memberId), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458 ID \u91CD\u590D");
        members.set(member.memberId, member.reportsTo);
      }
      for (const id of members.keys()) {
        const seen = /* @__PURE__ */ new Set();
        let cursor = id;
        while (cursor !== void 0) {
          invariant(members.has(cursor) && !seen.has(cursor), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u4E0A\u7EA7\u4E0D\u5B58\u5728\u6216\u7EC4\u7EC7\u5173\u7CFB\u6709\u5FAA\u73AF");
          seen.add(cursor);
          cursor = members.get(cursor);
        }
      }
    }
    for (const role of template.roles) {
      invariant(role !== null && typeof role === "object", "\u5DE5\u4F5C\u6D41\u5C97\u4F4D\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      textField(role.id, "\u5C97\u4F4D ID");
      textField(role.name, "\u5C97\u4F4D\u540D\u79F0");
      if (role.description !== void 0) textField(role.description, "\u5C97\u4F4D\u8BF4\u660E", true);
      if (role.memberId !== void 0) {
        textField(role.memberId, "\u8D1F\u8D23\u4EBA\u56E2\u961F\u6210\u5458");
        invariant(members.has(role.memberId), "\u8D1F\u8D23\u4EBA\u4E0D\u5728\u5F15\u5165\u7684\u56E2\u961F\u4E2D");
      }
      invariant(!roles.has(role.id), "\u5DE5\u4F5C\u6D41\u5C97\u4F4D ID \u91CD\u590D");
      roles.add(role.id);
    }
    invariant(Array.isArray(template.steps), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u5FC5\u987B\u4E3A\u6570\u7EC4");
    for (const step of template.steps) {
      invariant(roles.has(step.roleId), "\u5DE5\u4F5C\u6D41\u5F15\u7528\u7684\u5C97\u4F4D\u4E0D\u5B58\u5728");
      if (template.team) invariant(template.roles.some((role) => role.id === step.roleId && role.memberId && members.has(role.memberId)), "\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u4E0D\u5728\u5F15\u5165\u7684\u56E2\u961F\u4E2D");
    }
    validateWorkflows([{ ...template, steps: template.steps.map((step) => ({ ...step, memberId: step.roleId })) }], "memberId", roles);
  }
}
function bindWorkflow(team, workflow, bindings) {
  invariant(bindings !== null && typeof bindings === "object" && !Array.isArray(bindings), "\u5DE5\u4F5C\u6D41\u5C97\u4F4D\u6620\u5C04\u5FC5\u987B\u4E3A\u5BF9\u8C61");
  const roles = new Set(workflow.roles.map((role) => role.id));
  invariant(Object.keys(bindings).every((key) => roles.has(key)), "\u5DE5\u4F5C\u6D41\u5C97\u4F4D\u6620\u5C04\u5305\u542B\u672A\u77E5\u5C97\u4F4D");
  for (const role of usedWorkflowRoles(workflow)) invariant(team.members.some((member) => member.memberId === bindings[role.id]), "\u5DE5\u4F5C\u6D41\u5C97\u4F4D\u5FC5\u987B\u7ED1\u5B9A\u672C\u56E2\u961F\u6210\u5458");
  (team.workflows ??= []).push({
    id: globalThis.crypto.randomUUID(),
    name: workflow.name,
    sourceTemplateId: workflow.id,
    sourceTemplateVersion: workflow.version,
    ...workflow.maxAttempts !== void 0 ? { maxAttempts: workflow.maxAttempts } : {},
    steps: remapWorkflowStepIds(workflow.steps.map(({ roleId, ...step }) => ({ ...step, memberId: bindings[roleId] })), () => globalThis.crypto.randomUUID())
  });
}

// src/workflow/validation.ts
var integer2 = (value, min = 1, max = Number.MAX_SAFE_INTEGER) => invariant(Number.isSafeInteger(value) && Number(value) >= min && Number(value) <= max, "\u5DE5\u4F5C\u6D41\u6574\u6570\u8D85\u51FA\u8303\u56F4");
var date = (value) => invariant(typeof value === "string" && Number.isFinite(Date.parse(value)), "\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
function validateWorkflowRuns(state2) {
  const workflows2 = state2.workflowRuns ?? [];
  invariant(Array.isArray(workflows2), "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55\u5FC5\u987B\u4E3A\u6570\u7EC4");
  const ids = /* @__PURE__ */ new Set();
  const requests = /* @__PURE__ */ new Set();
  const tasks = /* @__PURE__ */ new Set();
  const taskById = new Map(state2.runs.map((task) => [task.id, task]));
  const teamById = new Map((state2.projectTeams ?? []).map((team) => [team.id, team]));
  for (const flow of workflows2) {
    invariant(flow && typeof flow === "object", "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BB0\u5F55\u65E0\u6548");
    for (const key of ["id", "projectId", "projectTeamId", "workflowId", "requestId", "request"]) textField(flow[key], key);
    invariant(!ids.has(flow.id), "\u5DE5\u4F5C\u6D41\u8FD0\u884C ID \u91CD\u590D");
    ids.add(flow.id);
    const requestKey = `${flow.projectId}/${flow.requestId}`;
    invariant(!requests.has(requestKey), "\u5DE5\u4F5C\u6D41\u5F00\u59CB\u8BF7\u6C42\u91CD\u590D");
    requests.add(requestKey);
    const team = teamById.get(flow.projectTeamId);
    invariant(team && team.projectId === flow.projectId, "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u6240\u5C5E\u9879\u76EE\u56E2\u961F\u4E0D\u5B58\u5728");
    validateWorkflows([flow.definition], "employeeId", new Set(team.members.map((member) => member.employeeId)));
    invariant(flow.definition.id === flow.workflowId, "\u5DE5\u4F5C\u6D41\u5FEB\u7167\u6807\u8BC6\u4E0D\u5339\u914D");
    integer2(flow.version);
    date(flow.createdAt);
    date(flow.updatedAt);
    if (flow.finishedAt !== void 0) date(flow.finishedAt);
    invariant(["running", "paused", "awaiting-review", "blocked", "succeeded", "cancelled"].includes(flow.status), "\u5DE5\u4F5C\u6D41\u72B6\u6001\u65E0\u6548");
    invariant(Array.isArray(flow.steps) && flow.steps.length === flow.definition.steps.length, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    let incomplete = false;
    flow.steps.forEach((step, index) => {
      invariant(step && step.stepId === flow.definition.steps[index].id, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u987A\u5E8F\u4E0D\u5339\u914D");
      invariant(["pending", "running", "awaiting-review", "accepted", "blocked", "cancelled"].includes(step.status), "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u72B6\u6001\u65E0\u6548");
      if (incomplete) invariant(["pending", "cancelled"].includes(step.status), "\u524D\u5E8F\u6B65\u9AA4\u672A\u9A8C\u6536\uFF0C\u4E0D\u80FD\u6267\u884C\u540E\u7EED\u6B65\u9AA4");
      if (step.status !== "accepted") incomplete = true;
      invariant(Array.isArray(step.attempts) && step.attempts.length <= (flow.definition.maxAttempts ?? 3), "\u5DE5\u4F5C\u6D41\u5C1D\u8BD5\u6B21\u6570\u65E0\u6548");
      if (["running", "awaiting-review", "accepted"].includes(step.status)) invariant(step.attempts.length > 0, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u7F3A\u5C11\u5458\u5DE5\u4EFB\u52A1");
      if (step.error !== void 0) textField(step.error, "\u6B65\u9AA4\u9519\u8BEF");
      step.attempts.forEach((attempt, attemptIndex) => {
        textField(attempt.runId, "\u6B65\u9AA4\u4EFB\u52A1 ID");
        date(attempt.createdAt);
        invariant(attempt.number === attemptIndex + 1 && !tasks.has(attempt.runId), "\u5DE5\u4F5C\u6D41\u5C1D\u8BD5\u6807\u8BC6\u91CD\u590D");
        tasks.add(attempt.runId);
        if (attempt.feedback !== void 0) textField(attempt.feedback, "\u8FD4\u5DE5\u610F\u89C1");
        if (attempt.invalidatedAt !== void 0) {
          date(attempt.invalidatedAt);
          textField(attempt.invalidationReason, "\u5931\u6548\u539F\u56E0");
        } else invariant(attempt.invalidationReason === void 0, "\u7F3A\u5C11\u4EA4\u4ED8\u5931\u6548\u65F6\u95F4");
        const task = taskById.get(attempt.runId);
        invariant(task && task.projectId === flow.projectId && task.employeeId === flow.definition.steps[index].employeeId, "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u4E0D\u80FD\u8DE8\u9879\u76EE\u6216\u66F4\u6362\u8D1F\u8D23\u5458\u5DE5");
        invariant(task.workflow?.workflowRunId === flow.id && task.workflow.stepId === step.stepId && task.workflow.attempt === attempt.number && !task.parentRunId, "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u94FE\u63A5\u4E0D\u5339\u914D");
        integer2(task.workflow.timeoutMs, 100, 36e5);
        invariant(task.workflow.timeoutMs === (flow.definition.steps[index].timeoutMs ?? 6e5), "\u5DE5\u4F5C\u6D41\u4EFB\u52A1\u8D85\u65F6\u4E0E\u8FD0\u884C\u5FEB\u7167\u4E0D\u4E00\u81F4");
        if (attempt.invalidatedAt !== void 0) invariant(task.status === "succeeded" && task.acceptance?.decision === "accepted", "\u4EC5\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u53EF\u6807\u4E3A\u672C\u8F6E\u5931\u6548");
        if (attemptIndex < step.attempts.length - 1) invariant(["failed", "cancelled"].includes(task.status) || task.status === "succeeded" && !!attempt.invalidatedAt, "\u65E7\u5C1D\u8BD5\u5C1A\u672A\u505C\u6B62\uFF0C\u4E0D\u80FD\u521B\u5EFA\u65B0\u5C1D\u8BD5");
      });
      const latest = taskById.get(step.attempts.at(-1)?.runId ?? "");
      if (step.status === "accepted") invariant(latest?.status === "succeeded" && latest.acceptance?.decision === "accepted" && !step.attempts.at(-1)?.invalidatedAt, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u5C1A\u672A\u9A8C\u6536");
      if (step.status === "awaiting-review") invariant(latest?.status === "awaiting-review", "\u5DE5\u4F5C\u6D41\u9A8C\u6536\u72B6\u6001\u4E0E\u5458\u5DE5\u4EFB\u52A1\u4E0D\u4E00\u81F4");
      if (["pending", "blocked"].includes(step.status) && latest) invariant(["failed", "cancelled"].includes(latest.status) || latest.status === "succeeded" && !!step.attempts.at(-1)?.invalidatedAt, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u4ECD\u6709\u672A\u7ED3\u675F\u7684\u5C1D\u8BD5");
    });
    const current2 = flow.steps.find((step) => step.status !== "accepted");
    if (flow.status === "succeeded") invariant(!current2 && flow.finishedAt, "\u5DE5\u4F5C\u6D41\u5C1A\u672A\u5168\u90E8\u9A8C\u6536");
    if (flow.status === "awaiting-review") invariant(current2?.status === "awaiting-review", "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u5F85\u9A8C\u6536\u6B65\u9AA4");
    if (flow.status === "blocked") invariant(current2?.status === "blocked", "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u5F85\u5904\u7406\u6B65\u9AA4");
    if (flow.status === "running") invariant(current2 && ["pending", "running"].includes(current2.status), "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u53EF\u6267\u884C\u6B65\u9AA4");
    if (flow.status === "paused") invariant(current2 && !["accepted", "cancelled"].includes(current2.status), "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u53EF\u6062\u590D\u6B65\u9AA4");
    if (flow.status === "cancelled") invariant(flow.steps.every((step) => ["accepted", "cancelled"].includes(step.status)) && flow.finishedAt, "\u53D6\u6D88\u5DE5\u4F5C\u6D41\u7684\u6B65\u9AA4\u672A\u5173\u95ED");
    invariant(Array.isArray(flow.commands) && flow.commands.length <= 256, "\u5DE5\u4F5C\u6D41\u547D\u4EE4\u8BB0\u5F55\u65E0\u6548");
    const commands = /* @__PURE__ */ new Set();
    for (const command of flow.commands) {
      textField(command.id, "\u547D\u4EE4\u6807\u8BC6");
      textField(command.fingerprint, "\u547D\u4EE4\u6458\u8981");
      invariant(!commands.has(command.id), "\u5DE5\u4F5C\u6D41\u547D\u4EE4\u91CD\u590D");
      commands.add(command.id);
    }
    invariant(Array.isArray(flow.events) && flow.events.length <= 300, "\u5DE5\u4F5C\u6D41\u4E8B\u4EF6\u8BB0\u5F55\u65E0\u6548");
    for (const event of flow.events) {
      date(event.at);
      textField(event.kind, "\u4E8B\u4EF6\u7C7B\u578B");
      textField(event.message, "\u4E8B\u4EF6\u5185\u5BB9");
    }
  }
  for (const task of state2.runs) if (task.workflow) invariant(tasks.has(task.id), "\u5458\u5DE5\u4EFB\u52A1\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u5DE5\u4F5C\u6D41\u5C1D\u8BD5");
}

// src/work/validation.ts
var object2 = (value, label) => {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label}\u5FC5\u987B\u4E3A\u5BF9\u8C61`);
  return value;
};
var string = (value, label, max = 2e4, empty = false) => {
  textField(value, label, empty);
  invariant(value.length <= max, `${label}\u8FC7\u957F`);
};
var array = (value, label, max) => {
  invariant(Array.isArray(value) && value.length <= max, `${label}\u5FC5\u987B\u4E3A\u6709\u9650\u6570\u7EC4`);
  return value;
};
var strings2 = (value, label, max = 100) => {
  const a = array(value, label, max);
  a.forEach((item) => string(item, label));
  invariant(new Set(a).size === a.length, `${label}\u91CD\u590D`);
};
var number = (value, label, min = 1, max = Number.MAX_SAFE_INTEGER) => invariant(Number.isSafeInteger(value) && value >= min && value <= max, `${label}\u65E0\u6548`);
var time = (value) => {
  string(value, "\u65F6\u95F4", 100);
  invariant(Number.isFinite(Date.parse(value)), "\u65F6\u95F4\u65E0\u6548");
};
var enumValue = (value, choices, label) => invariant(typeof value === "string" && choices.includes(value), `${label}\u65E0\u6548`);
var identity = (value, ids, label) => {
  const row = object2(value, label);
  string(row.id, "ID", 200);
  invariant(!ids.has(row.id), `${label} ID \u91CD\u590D`);
  ids.add(row.id);
  number(row.version, "\u7248\u672C");
  time(row.createdAt);
  time(row.updatedAt);
};
var current = (d) => d?.revisions.at(-1);
var accepted = (d) => current(d)?.review?.decision === "accepted" && !current(d)?.invalidatedAt;
function validateProjectWork(state2) {
  if (state2.workState === void 0) {
    invariant(!state2.runs.some((run) => run.workTaskId !== void 0), "\u9879\u76EE\u4EFB\u52A1\u6267\u884C\u7F3A\u5C11\u4EFB\u52A1\u767B\u8BB0");
    return;
  }
  const s = state2.workState;
  object2(s, "\u9879\u76EE\u5DE5\u4F5C");
  array(s.briefs, "\u9879\u76EE\u76EE\u6807", 1e3);
  array(s.tasks, "\u9879\u76EE\u4EFB\u52A1", 1e4);
  array(s.deliverables, "\u9879\u76EE\u6210\u679C", 3e4);
  array(s.events, "\u9879\u76EE\u4E8B\u4EF6", 2e3);
  array(s.receipts, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267", 512);
  const project = (id) => invariant(state2.projects.some((project2) => project2.id === id), "\u5DE5\u4F5C\u9879\u76EE\u4E0D\u5B58\u5728");
  const refs = (value, projectId) => {
    array(value, "\u8F93\u5165\u6210\u679C\u7248\u672C", 5e3);
    const ids = /* @__PURE__ */ new Set();
    for (const item of value) {
      object2(item, "\u8F93\u5165\u6210\u679C\u7248\u672C");
      string(item.deliverableId, "\u8F93\u5165\u6210\u679C ID", 200);
      invariant(!ids.has(item.deliverableId), "\u8F93\u5165\u6210\u679C\u91CD\u590D");
      ids.add(item.deliverableId);
      number(item.version, "\u8F93\u5165\u7248\u672C");
      const d = s.deliverables.find((d2) => d2.id === item.deliverableId && d2.projectId === projectId);
      invariant(d?.revisions.some((revision) => revision.version === item.version), "\u8F93\u5165\u6210\u679C\u7248\u672C\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
    }
  };
  const refsCurrent = (value) => value.every((ref) => {
    const d = s.deliverables.find((d2) => d2.id === ref.deliverableId);
    return current(d)?.version === ref.version && accepted(d);
  });
  const briefIds = /* @__PURE__ */ new Set();
  const briefProjects = /* @__PURE__ */ new Set();
  for (const brief of s.briefs) {
    identity(brief, briefIds, "\u9879\u76EE\u76EE\u6807");
    project(brief.projectId);
    invariant(!briefProjects.has(brief.projectId), "\u9879\u76EE\u76EE\u6807\u91CD\u590D");
    briefProjects.add(brief.projectId);
    string(brief.goal, "\u9879\u76EE\u76EE\u6807");
    string(brief.scope, "\u9879\u76EE\u8303\u56F4", 2e4, true);
    strings2(brief.completionCriteria, "\u9879\u76EE\u5B8C\u6210\u6807\u51C6");
    invariant(brief.completionCriteria.length > 0, "\u7F3A\u5C11\u9879\u76EE\u5B8C\u6210\u6807\u51C6");
    strings2(brief.requiredDeliverableIds, "\u9879\u76EE\u5FC5\u4EA4\u6210\u679C");
    number(brief.maxConcurrent, "\u9879\u76EE\u5E76\u53D1\u6570", 1, 16);
    invariant(typeof brief.autoDispatch === "boolean", "\u81EA\u52A8\u8C03\u5EA6\u5F00\u5173\u65E0\u6548");
    enumValue(brief.status, ["draft", "running", "paused", "completed"], "\u9879\u76EE\u72B6\u6001");
    invariant(!brief.autoDispatch || brief.status === "running", "\u4EC5\u8FD0\u884C\u4E2D\u7684\u9879\u76EE\u53EF\u4EE5\u81EA\u52A8\u8C03\u5EA6");
    for (const id of brief.requiredDeliverableIds) invariant(s.deliverables.some((d) => d.id === id && d.projectId === brief.projectId), "\u9879\u76EE\u5FC5\u4EA4\u6210\u679C\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
  }
  const taskIds = /* @__PURE__ */ new Set();
  for (const task of s.tasks) {
    identity(task, taskIds, "\u4EFB\u52A1");
    project(task.projectId);
    string(task.title, "\u4EFB\u52A1\u6807\u9898", 300);
    string(task.goal, "\u4EFB\u52A1\u76EE\u6807");
    invariant(state2.employees.some((employee) => employee.id === task.employeeId && employee.projectId === task.projectId), "\u4EFB\u52A1\u8D1F\u8D23\u4EBA\u4E0D\u5B58\u5728\u6216\u8DE8\u9879\u76EE");
    strings2(task.inputs, "\u4EFB\u52A1\u8F93\u5165");
    strings2(task.acceptanceCriteria, "\u4EFB\u52A1\u9A8C\u6536\u6807\u51C6");
    invariant(task.acceptanceCriteria.length > 0, "\u4EFB\u52A1\u7F3A\u5C11\u9A8C\u6536\u6807\u51C6");
    strings2(task.dependencyTaskIds, "\u524D\u7F6E\u4EFB\u52A1");
    strings2(task.requiredDeliverableIds, "\u4EFB\u52A1\u6210\u679C", 50);
    strings2(task.attemptRunIds, "\u4EFB\u52A1\u5C1D\u8BD5", 30);
    invariant(task.manualReview === true, "\u9879\u76EE\u4EFB\u52A1\u5FC5\u987B\u4EBA\u5DE5\u9A8C\u6536");
    enumValue(task.status, ["draft", "ready", "running", "awaiting-review", "accepted", "blocked", "needs-revalidation", "cancelled"], "\u4EFB\u52A1\u72B6\u6001");
    refs(task.inputVersions, task.projectId);
    for (const depId of task.dependencyTaskIds) invariant(depId !== task.id && s.tasks.some((dep) => dep.id === depId && dep.projectId === task.projectId), "\u524D\u7F6E\u4EFB\u52A1\u4E0D\u5B58\u5728\u3001\u8DE8\u9879\u76EE\u6216\u6307\u5411\u81EA\u8EAB");
    for (const id of task.requiredDeliverableIds) invariant(s.deliverables.some((d) => d.id === id && d.taskId === task.id && d.projectId === task.projectId), "\u4EFB\u52A1\u6210\u679C\u5F52\u5C5E\u65E0\u6548");
    for (const id of task.attemptRunIds) {
      const run = state2.runs.find((run2) => run2.id === id);
      invariant(run?.workTaskId === task.id && run.projectId === task.projectId, "\u4EFB\u52A1\u5C1D\u8BD5\u94FE\u63A5\u65E0\u6548");
    }
    if (task.status === "running") invariant(task.attemptRunIds.length > 0, "\u8FD0\u884C\u4EFB\u52A1\u7F3A\u5C11\u6267\u884C\u5C1D\u8BD5");
    if (task.error !== void 0) string(task.error, "\u4EFB\u52A1\u9519\u8BEF", 2e4, true);
    if (task.feedback !== void 0) string(task.feedback, "\u4EFB\u52A1\u53CD\u9988", 2e4, true);
    if (task.sourceWorkflow !== void 0) {
      object2(task.sourceWorkflow, "\u6765\u6E90\u6D41\u7A0B");
      string(task.sourceWorkflow.projectTeamId, "\u6765\u6E90\u56E2\u961F", 200);
      string(task.sourceWorkflow.workflowId, "\u6765\u6E90\u6D41\u7A0B", 200);
      string(task.sourceWorkflow.stepId, "\u6765\u6E90\u6B65\u9AA4", 200);
    }
    if (task.status === "accepted") {
      invariant(refsCurrent(task.inputVersions), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u5F15\u7528\u65E7\u8F93\u5165\u7248\u672C");
      invariant(task.dependencyTaskIds.every((id) => s.tasks.find((dep) => dep.id === id)?.status === "accepted"), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u7684\u524D\u7F6E\u4EFB\u52A1\u672A\u9A8C\u6536");
      invariant(task.requiredDeliverableIds.length > 0 && task.requiredDeliverableIds.every((id) => accepted(s.deliverables.find((d) => d.id === id))), "\u5DF2\u9A8C\u6536\u4EFB\u52A1\u7F3A\u5C11\u5F53\u524D\u5DF2\u9A8C\u6536\u6210\u679C");
    }
  }
  const remaining = new Map(s.tasks.map((task) => [task.id, task.dependencyTaskIds.length]));
  const dependents = /* @__PURE__ */ new Map();
  for (const task of s.tasks) for (const id of task.dependencyTaskIds) dependents.set(id, [...dependents.get(id) ?? [], task.id]);
  const queue = [...remaining].filter(([, count]) => count === 0).map(([id]) => id);
  let visited = 0;
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index];
    visited++;
    for (const child of dependents.get(id) ?? []) {
      remaining.set(child, remaining.get(child) - 1);
      if (remaining.get(child) === 0) queue.push(child);
    }
  }
  invariant(visited === s.tasks.length, "\u4EFB\u52A1\u4F9D\u8D56\u5B58\u5728\u5FAA\u73AF");
  const deliverableIds = /* @__PURE__ */ new Set();
  for (const d of s.deliverables) {
    identity(d, deliverableIds, "\u6210\u679C");
    project(d.projectId);
    string(d.title, "\u6210\u679C\u6807\u9898", 300);
    invariant(s.tasks.some((task) => task.id === d.taskId && task.projectId === d.projectId && task.requiredDeliverableIds.includes(d.id)), "\u6210\u679C\u6240\u5C5E\u4EFB\u52A1\u65E0\u6548");
    array(d.revisions, "\u6210\u679C\u7248\u672C", 200);
    let previous = 0;
    for (const revision of d.revisions) {
      object2(revision, "\u6210\u679C\u7248\u672C");
      number(revision.version, "\u6210\u679C\u4FEE\u8BA2\u7248\u672C");
      invariant(revision.version === previous + 1, "\u6210\u679C\u4FEE\u8BA2\u7248\u672C\u5FC5\u987B\u8FDE\u7EED");
      previous = revision.version;
      time(revision.createdAt);
      refs(revision.inputVersions, d.projectId);
      invariant(revision.content !== void 0 || revision.path !== void 0, "\u6210\u679C\u7248\u672C\u7F3A\u5C11\u5185\u5BB9\u6216\u8DEF\u5F84");
      if (revision.content !== void 0) string(revision.content, "\u6210\u679C\u5185\u5BB9", 1e5, true);
      if (revision.path !== void 0) {
        string(revision.path, "\u6210\u679C\u8DEF\u5F84", 2e3);
        invariant(!revision.path.startsWith("/") && !revision.path.includes("\\") && !revision.path.includes("\0") && !/^[A-Za-z]:/.test(revision.path) && !revision.path.split("/").includes(".."), "\u6210\u679C\u8DEF\u5F84\u5FC5\u987B\u5728\u9879\u76EE\u5185");
      }
      if (revision.mediaType !== void 0) string(revision.mediaType, "\u6210\u679C\u5A92\u4F53\u7C7B\u578B", 200);
      if (revision.producerRunId !== void 0) invariant(s.tasks.find((task) => task.id === d.taskId).attemptRunIds.includes(revision.producerRunId), "\u6210\u679C\u6765\u6E90\u6267\u884C\u65E0\u6548");
      array(revision.reviews, "\u6210\u679C\u9A8C\u6536\u5386\u53F2", 100);
      for (const review of revision.reviews) {
        object2(review, "\u6210\u679C\u9A8C\u6536");
        enumValue(review.decision, ["accepted", "rejected"], "\u6210\u679C\u9A8C\u6536\u7ED3\u8BBA");
        string(review.reviewer, "\u9A8C\u6536\u4EBA", 300);
        string(review.note, "\u9A8C\u6536\u5907\u6CE8", 2e4, true);
        time(review.at);
      }
      invariant(JSON.stringify(revision.review) === JSON.stringify(revision.reviews.at(-1)), "\u5F53\u524D\u9A8C\u6536\u7ED3\u8BBA\u4E0E\u5386\u53F2\u4E0D\u5339\u914D");
      if (revision.invalidatedAt !== void 0) {
        time(revision.invalidatedAt);
        string(revision.invalidationReason, "\u6210\u679C\u5931\u6548\u539F\u56E0");
      } else invariant(revision.invalidationReason === void 0, "\u5931\u6548\u539F\u56E0\u7F3A\u5C11\u65F6\u95F4");
    }
    if (accepted(d)) invariant(refsCurrent(current(d).inputVersions), "\u5F53\u524D\u5DF2\u9A8C\u6536\u6210\u679C\u5F15\u7528\u65E7\u8F93\u5165\u7248\u672C");
  }
  for (const run of state2.runs) if (run.workTaskId !== void 0) {
    string(run.workTaskId, "\u5173\u8054\u9879\u76EE\u4EFB\u52A1", 200);
    invariant(!run.workflow && !run.parentRunId, "\u9879\u76EE\u4EFB\u52A1\u5C1D\u8BD5\u4E0D\u80FD\u540C\u65F6\u5C5E\u4E8E\u5DE5\u4F5C\u6D41\u6216\u59D4\u6D3E");
    invariant(s.tasks.some((task) => task.id === run.workTaskId && task.projectId === run.projectId && task.attemptRunIds.includes(run.id)), "\u6267\u884C\u5C1D\u8BD5\u7F3A\u5C11\u9879\u76EE\u4EFB\u52A1\u767B\u8BB0");
  }
  const eventIds = /* @__PURE__ */ new Set();
  for (const event of s.events) {
    object2(event, "\u9879\u76EE\u4E8B\u4EF6");
    string(event.id, "\u4E8B\u4EF6 ID", 200);
    invariant(!eventIds.has(event.id), "\u4E8B\u4EF6 ID \u91CD\u590D");
    eventIds.add(event.id);
    project(event.projectId);
    if (event.taskId !== void 0) invariant(s.tasks.some((task) => task.id === event.taskId && task.projectId === event.projectId), "\u4E8B\u4EF6\u4EFB\u52A1\u65E0\u6548");
    string(event.kind, "\u4E8B\u4EF6\u7C7B\u578B", 200);
    string(event.message, "\u4E8B\u4EF6\u5185\u5BB9", 2e4);
    time(event.at);
  }
  const receiptIds = /* @__PURE__ */ new Set();
  for (const receipt of s.receipts) {
    object2(receipt, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267");
    string(receipt.id, "\u8BF7\u6C42 ID", 200);
    invariant(!receiptIds.has(receipt.id), "\u9879\u76EE\u547D\u4EE4\u8BF7\u6C42\u91CD\u590D");
    receiptIds.add(receipt.id);
    invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u9879\u76EE\u547D\u4EE4\u6458\u8981\u65E0\u6548");
    time(receipt.createdAt);
    invariant(receipt.result && typeof receipt.result === "object" && JSON.stringify(receipt.result).length <= 2e6, "\u9879\u76EE\u547D\u4EE4\u56DE\u6267\u7ED3\u679C\u65E0\u6548");
  }
  for (const brief of s.briefs) if (brief.status === "completed") {
    invariant(brief.requiredDeliverableIds.length > 0, "\u5DF2\u5B8C\u6210\u9879\u76EE\u7F3A\u5C11\u5FC5\u4EA4\u6210\u679C");
    invariant(s.tasks.filter((task) => task.projectId === brief.projectId).every((task) => ["accepted", "cancelled"].includes(task.status)), "\u5DF2\u5B8C\u6210\u9879\u76EE\u4ECD\u6709\u672A\u9A8C\u6536\u4EFB\u52A1");
    invariant(brief.requiredDeliverableIds.every((id) => {
      const d = s.deliverables.find((d2) => d2.id === id);
      return accepted(d) && refsCurrent(current(d).inputVersions) && s.tasks.find((task) => task.id === d.taskId)?.status === "accepted";
    }), "\u5DF2\u5B8C\u6210\u9879\u76EE\u5FC5\u4EA4\u6210\u679C\u5C1A\u672A\u9A8C\u6536");
  }
}

// src/domain/conversation-workflow.ts
var randomUUID = () => globalThis.crypto.randomUUID();
function installationDefinition(state2, instance) {
  const team = state2.projectTeams?.find((entry) => entry.id === instance.projectTeamId && entry.projectId === instance.projectId);
  const workflow = team?.workflows.find((entry) => entry.id === instance.workflowId);
  invariant(team && workflow, "\u9879\u76EE\u5DE5\u4F5C\u6D41\u526F\u672C\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5\u9879\u76EE\u914D\u7F6E");
  return { team, workflow };
}
function currentInstance(state2, projectId, sessionId) {
  const configuration = state2.conversationWorkflows;
  const selection = configuration?.selections.find((entry) => entry.projectId === projectId && entry.sessionId === sessionId);
  const instanceId = selection ? selection.instanceId : configuration?.defaults.find((entry) => entry.projectId === projectId)?.instanceId ?? null;
  return { selection, instance: configuration?.instances.find((entry) => entry.projectId === projectId && entry.id === instanceId) };
}
function descendants(state2, projectId, ownerId, team) {
  const members = new Set(team.members.map((entry) => entry.employeeId));
  const included = /* @__PURE__ */ new Set([ownerId]);
  for (let changed2 = true; changed2; ) {
    changed2 = false;
    for (const employee of state2.employees) if (employee.projectId === projectId && members.has(employee.id) && employee.status === "active" && employee.managerId && included.has(employee.managerId) && !included.has(employee.id)) {
      included.add(employee.id);
      changed2 = true;
    }
  }
  return [...included];
}
function unavailableSource(state2, template) {
  if (!template.team) return "\u8BF7\u5148\u4E3A\u5DE5\u4F5C\u6D41\u5F15\u5165\u56E2\u961F\u5E76\u8BBE\u7F6E\u6B65\u9AA4\u8D1F\u8D23\u4EBA";
  if (!template.steps.length) return "\u5DE5\u4F5C\u6D41\u6CA1\u6709\u6B65\u9AA4";
  for (const member of template.team.members) {
    const employee = state2.templates.find((entry) => entry.id === member.templateId);
    if (!employee || employee.status === "archived") return "\u5DE5\u4F5C\u6D41\u542B\u5DF2\u79FB\u9664\u7684\u81EA\u7531\u804C\u4E1A\u4EBA";
    if (!employee.modules.responsibilities.mission.trim() || !employee.modules.responsibilities.duties.length) return `\u8BF7\u5148\u5B8C\u5584\u201C${employee.name}\u201D\u7684\u5C97\u4F4D\u804C\u8D23`;
  }
  return void 0;
}
function conversationWorkflowChoices(state2, projectId) {
  const installed = (state2.conversationWorkflows?.instances ?? []).filter((entry) => entry.projectId === projectId);
  const choices = (state2.workflowTemplates ?? []).map((template) => {
    const previous = installed.find((entry) => entry.workflowTemplateId === template.id);
    const unavailableReason = previous ? installationDefinition(state2, previous).team.status === "cancelled" ? "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528" : void 0 : unavailableSource(state2, template);
    return {
      id: template.id,
      name: template.name,
      version: template.version,
      installed: Boolean(previous),
      available: !unavailableReason,
      ...unavailableReason ? { unavailableReason } : {},
      templateVersions: Object.fromEntries((template.team?.members ?? []).map((member) => [member.templateId, state2.templates.find((entry) => entry.id === member.templateId)?.version ?? 0]))
    };
  });
  return choices;
}
function conversationWorkflowLibraryNeedsSync(state2) {
  return (state2.conversationWorkflows?.instances ?? []).some((instance) => !instance.definitionSource || state2.workflowTemplates?.some((template) => template.id === instance.workflowTemplateId && template.version !== instance.workflowTemplateVersion));
}
function synchronizeConversationWorkflowLibrary(state2, createEmployee) {
  const templates = state2.workflowTemplates ??= [];
  for (const instance of state2.conversationWorkflows?.instances ?? []) {
    const { team, workflow } = installationDefinition(state2, instance);
    let template = templates.find((entry) => entry.id === instance.workflowTemplateId);
    if (!instance.definitionSource && !template) {
      const members2 = team.members.map((member) => {
        const employee = state2.employees.find((entry) => entry.id === member.employeeId && entry.projectId === instance.projectId);
        invariant(employee, "\u65E7\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u5458\u5DE5\u4E0D\u5B58\u5728");
        if (!state2.templates.some((entry) => entry.id === employee.templateId)) state2.templates.push({
          id: employee.templateId,
          name: employee.templateName,
          description: "",
          version: employee.templateVersion,
          status: "ready",
          modules: structuredClone(employee.modules),
          createdAt: employee.createdAt,
          updatedAt: employee.updatedAt
        });
        const manager = team.members.find((entry) => entry.employeeId === employee.managerId);
        return { memberId: member.memberId, templateId: employee.templateId, name: employee.name, ...manager ? { reportsTo: manager.memberId } : {} };
      });
      template = {
        id: instance.workflowTemplateId,
        name: workflow.name,
        description: "",
        version: instance.workflowTemplateVersion,
        roles: members2.map((member) => ({ id: member.memberId, memberId: member.memberId, name: member.name })),
        team: { sourceTeamId: instance.sourceTeamId, sourceTeamVersion: instance.sourceTeamVersion, name: team.name, knowledgeEnabled: team.knowledgeEnabled ?? true, members: members2 },
        steps: workflow.steps.map(({ employeeId, ...step }) => {
          const member = team.members.find((entry) => entry.employeeId === employeeId);
          invariant(member, "\u65E7\u5DE5\u4F5C\u6D41\u8D1F\u8D23\u4EBA\u4E0D\u5C5E\u4E8E\u56E2\u961F");
          return { ...structuredClone(step), roleId: member.memberId };
        }),
        ...workflow.maxAttempts !== void 0 ? { maxAttempts: workflow.maxAttempts } : {},
        createdAt: instance.createdAt,
        updatedAt: instance.updatedAt
      };
      templates.push(template);
    }
    instance.definitionSource = "library";
    if (!template || template.version !== instance.workflowTemplateVersion) {
      invariant(!state2.runs.some((run) => run.conversationWorkflow?.instanceId === instance.id && ["queued", "running", "blocked"].includes(run.status)), "\u6B64\u5DE5\u4F5C\u6D41\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7ED3\u675F\u672C\u8F6E\u540E\u518D\u4FEE\u6539\u6216\u79FB\u9664\u5B9A\u4E49");
      invariant(!state2.workflowRuns?.some((run) => run.projectTeamId === team.id && !["succeeded", "cancelled"].includes(run.status)), "\u6B64\u5DE5\u4F5C\u6D41\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7ED3\u675F\u672C\u8F6E\u540E\u518D\u4FEE\u6539\u6216\u79FB\u9664\u5B9A\u4E49");
    }
    if (!template || template.version === instance.workflowTemplateVersion) continue;
    invariant(template.team && template.steps.length, "\u5F15\u7528\u4E2D\u7684\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4FDD\u7559\u56E2\u961F\u548C\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4");
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const bindings = new Map(team.members.map((member) => [member.memberId, member.employeeId]));
    const members = template.team.members.map((member) => {
      let employee = state2.employees.find((entry) => entry.id === bindings.get(member.memberId));
      if (employee && employee.templateId !== member.templateId) {
        invariant(!state2.runs.some((run) => run.conversationWorkflow?.instanceId === instance.id && run.employeeId === employee.id), "\u5DF2\u6709\u4EA4\u4ED8\u7684\u56E2\u961F\u6210\u5458\u4E0D\u80FD\u66FF\u6362\uFF0C\u8BF7\u65B0\u589E\u6210\u5458");
        employee = void 0;
      }
      if (!employee) {
        employee = createEmployee({ projectId: instance.projectId, templateId: member.templateId, ...member.name ? { name: member.name } : {} }, team.id);
        employee.status = team.status === "cancelled" ? "paused" : "active";
      }
      bindings.set(member.memberId, employee.id);
      return { memberId: member.memberId, employeeId: employee.id };
    });
    for (const old of team.members) if (!members.some((member) => member.employeeId === old.employeeId)) invariant(!state2.runs.some((run) => run.conversationWorkflow?.instanceId === instance.id && run.employeeId === old.employeeId), "\u5DF2\u6709\u4EA4\u4ED8\u7684\u56E2\u961F\u6210\u5458\u4E0D\u80FD\u79FB\u9664\uFF0C\u8BF7\u4FDD\u7559\u5386\u53F2\u6210\u5458");
    const steps = template.steps.map(({ roleId, ...step }) => {
      const member = template.roles.find((role) => role.id === roleId)?.memberId;
      invariant(member && bindings.has(member), "\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u4E0D\u5C5E\u4E8E\u5DE5\u4F5C\u6D41\u56E2\u961F");
      return { ...structuredClone(step), employeeId: bindings.get(member) };
    });
    for (const run of state2.runs.filter((run2) => run2.conversationWorkflow?.instanceId === instance.id)) {
      const next = steps.find((step) => step.id === run.conversationWorkflow.stepId);
      invariant(next && (run.parentRunId || next.employeeId === run.employeeId), "\u5DF2\u6709\u4EA4\u4ED8\u7684\u6B65\u9AA4\u4E0D\u80FD\u79FB\u9664\u6216\u66F4\u6362\u8D1F\u8D23\u4EBA\uFF0C\u8BF7\u65B0\u589E\u6B65\u9AA4");
    }
    const contract = (step) => JSON.stringify([step.instruction, step.inputs ?? [], step.outputs ?? [], step.acceptanceCriteria ?? [], step.timeoutMs, step.onRejectStepId, step.employeeId]);
    const changedAt = steps.findIndex((step, index) => {
      const old = workflow.steps.find((entry) => entry.id === step.id);
      return !old || workflow.steps[index]?.id !== step.id || contract(old) !== contract(step);
    });
    if (changedAt >= 0) {
      for (const completion of instance.completions) if (!completion.invalidatedAt && steps.findIndex((step) => step.id === completion.stepId) >= changedAt) {
        completion.invalidatedAt = at;
        completion.invalidationReason = "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u5DF2\u66F4\u65B0\uFF0C\u9700\u8981\u91CD\u65B0\u9A8C\u8BC1";
      }
    }
    for (const member of template.team.members) {
      const employee = state2.employees.find((entry) => entry.id === bindings.get(member.memberId));
      const managerId = member.reportsTo ? bindings.get(member.reportsTo) : void 0;
      if (employee.managerId !== managerId) {
        if (managerId) employee.managerId = managerId;
        else delete employee.managerId;
        employee.version++;
        employee.updatedAt = at;
      }
    }
    team.members = members;
    team.name = template.team.name;
    team.teamTemplateVersion = template.team.sourceTeamVersion;
    team.version = (team.version ?? 1) + 1;
    team.updatedAt = at;
    workflow.name = template.name;
    workflow.steps = steps;
    workflow.version = (workflow.version ?? 1) + 1;
    if (template.maxAttempts !== void 0) workflow.maxAttempts = template.maxAttempts;
    else delete workflow.maxAttempts;
    workflow.templateWorkflowVersion = template.version;
    instance.workflowTemplateVersion = template.version;
    instance.sourceTeamId = template.team.sourceTeamId;
    instance.sourceTeamVersion = template.team.sourceTeamVersion;
    if (!instance.currentStepId || !steps.some((step) => step.id === instance.currentStepId)) instance.currentStepId = steps.find((step) => !instance.completions.some((item) => item.stepId === step.id && !item.invalidatedAt))?.id;
    instance.version++;
    instance.updatedAt = at;
  }
}
function resolveConversationWorkflow(state2, projectId, sessionId) {
  const { selection, instance } = currentInstance(state2, projectId, sessionId);
  const base = {
    projectId,
    sessionId,
    selection: selection ? "override" : "inherit",
    instanceId: instance?.id ?? null,
    steps: [],
    activeEmployeeIds: [],
    relatedOwnerIds: [],
    choices: conversationWorkflowChoices(state2, projectId)
  };
  if (!instance) return base;
  const { team, workflow } = installationDefinition(state2, instance);
  const completed = new Set(instance.completions.filter((entry) => !entry.invalidatedAt).map((entry) => entry.stepId));
  const step = workflow.steps.find((entry) => entry.id === instance.currentStepId);
  const owner = step ? state2.employees.find((entry) => entry.projectId === projectId && entry.id === step.employeeId && entry.status === "active") : void 0;
  const unavailableReason = instance.definitionSource && !state2.workflowTemplates?.some((template) => template.id === instance.workflowTemplateId) ? "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u5DF2\u4ECE\u5E93\u4E2D\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u5DE5\u4F5C\u6D41\u6216\u65E0" : team.status === "cancelled" ? "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528" : step && !owner ? "\u5F53\u524D\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u5DF2\u6682\u505C" : void 0;
  return {
    ...base,
    instanceId: instance.id,
    instanceVersion: instance.version,
    workflowTemplateId: instance.workflowTemplateId,
    workflowTemplateVersion: instance.workflowTemplateVersion,
    name: workflow.name,
    projectTeamId: team.id,
    workflowId: workflow.id,
    ...instance.currentStepId ? { currentStepId: instance.currentStepId } : {},
    steps: workflow.steps.map((entry) => ({ ...structuredClone(entry), status: entry.id === instance.currentStepId ? "current" : completed.has(entry.id) ? "completed" : "pending" })),
    ...!unavailableReason && owner ? { owner: structuredClone(owner), activeEmployeeIds: descendants(state2, projectId, owner.id, team) } : {},
    relatedOwnerIds: [...new Set(workflow.steps.map((entry) => entry.employeeId))].filter((id) => id !== owner?.id && state2.employees.some((entry) => entry.id === id && entry.projectId === projectId && entry.status === "active")),
    ...unavailableReason ? { unavailableReason } : {}
  };
}
function install(state2, input, createEmployee) {
  invariant(state2.workflowTemplates?.some((template2) => template2.id === input.workflowTemplateId), "\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
  const existing = state2.conversationWorkflows?.instances.find((entry) => entry.projectId === input.projectId && entry.workflowTemplateId === input.workflowTemplateId);
  if (existing) {
    invariant(installationDefinition(state2, existing).team.status !== "cancelled", "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528");
    return existing;
  }
  const template = state2.workflowTemplates?.find((entry) => entry.id === input.workflowTemplateId);
  invariant(template, "\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
  if (template.version !== input.workflowTemplateVersion) throw new WorkforceError("CONFLICT", "\u5DE5\u4F5C\u6D41\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
  const unavailable = unavailableSource(state2, template);
  invariant(!unavailable, unavailable ?? "\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u7528");
  const snapshot = template.team;
  invariant(input.templateVersions && typeof input.templateVersions === "object" && !Array.isArray(input.templateVersions), "\u8BF7\u9009\u62E9\u5F53\u524D\u7248\u672C\u7684\u5DE5\u4F5C\u6D41\u4EBA\u5458");
  for (const member of snapshot.members) {
    const employee = state2.templates.find((entry) => entry.id === member.templateId);
    if (input.templateVersions[employee.id] !== employee.version) throw new WorkforceError("CONFLICT", `\u201C${employee.name}\u201D\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9\u5DE5\u4F5C\u6D41`);
  }
  const at = (/* @__PURE__ */ new Date()).toISOString();
  const originalTeam = state2.teams.find((team2) => team2.id === snapshot.sourceTeamId && team2.version === snapshot.sourceTeamVersion);
  const knowledgeEnabled = snapshot.knowledgeEnabled ?? (originalTeam ? originalTeam.knowledgeEnabled ?? true : false);
  const team = {
    id: randomUUID(),
    projectId: input.projectId,
    teamTemplateId: `conversation-workflow:${template.id}`,
    teamTemplateVersion: snapshot.sourceTeamVersion,
    name: snapshot.name,
    knowledgeEnabled,
    status: "active",
    version: 1,
    members: [],
    workflows: [],
    createdAt: at,
    updatedAt: at
  };
  const members = /* @__PURE__ */ new Map();
  for (const member of snapshot.members) {
    const employee = createEmployee({ projectId: input.projectId, templateId: member.templateId, ...member.name ? { name: member.name } : {} }, team.id);
    employee.status = "active";
    members.set(member.memberId, employee);
    team.members.push({ memberId: member.memberId, employeeId: employee.id });
  }
  for (const member of snapshot.members) if (member.reportsTo) members.get(member.memberId).managerId = members.get(member.reportsTo).id;
  const workflow = {
    id: randomUUID(),
    templateWorkflowId: template.id,
    templateWorkflowVersion: template.version,
    name: template.name,
    version: 1,
    ...template.maxAttempts !== void 0 ? { maxAttempts: template.maxAttempts } : {},
    steps: template.steps.map(({ roleId, ...step }) => {
      const memberId = template.roles.find((role) => role.id === roleId)?.memberId;
      invariant(memberId && members.has(memberId), "\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u4E0D\u5C5E\u4E8E\u5DE5\u4F5C\u6D41\u56E2\u961F");
      return { ...structuredClone(step), employeeId: members.get(memberId).id };
    })
  };
  team.workflows.push(workflow);
  (state2.projectTeams ??= []).push(team);
  const instance = {
    id: randomUUID(),
    projectId: input.projectId,
    workflowTemplateId: template.id,
    workflowTemplateVersion: template.version,
    sourceTeamId: snapshot.sourceTeamId,
    sourceTeamVersion: snapshot.sourceTeamVersion,
    projectTeamId: team.id,
    workflowId: workflow.id,
    currentStepId: workflow.steps[0].id,
    completions: [],
    definitionSource: "library",
    version: 1,
    createdAt: at,
    updatedAt: at
  };
  state2.conversationWorkflows.instances.push(instance);
  return instance;
}
function selectConversationWorkflow(state2, input, createEmployee) {
  textField(input.projectId, "\u9879\u76EE ID");
  textField(input.sessionId, "\u5BF9\u8BDD ID");
  invariant(state2.projects.some((entry) => entry.id === input.projectId), "\u9879\u76EE\u4E0D\u5B58\u5728");
  invariant(input.workflowTemplateId === null || typeof input.workflowTemplateId === "string" && input.workflowTemplateId.trim(), "\u5DE5\u4F5C\u6D41\u9009\u62E9\u65E0\u6548");
  const configuration = state2.conversationWorkflows ??= { instances: [], defaults: [], selections: [] };
  invariant(!configuration.selections.some((entry) => entry.sessionId === input.sessionId && entry.projectId !== input.projectId), "\u5BF9\u8BDD\u5C5E\u4E8E\u5176\u4ED6\u9879\u76EE");
  const instance = input.workflowTemplateId === null ? void 0 : install(state2, input, createEmployee);
  if (instance && !configuration.defaults.some((entry) => entry.projectId === input.projectId)) {
    configuration.defaults.push({ projectId: input.projectId, instanceId: instance.id });
    configuration.selections = configuration.selections.filter((entry) => entry.projectId !== input.projectId);
  }
  const previous = configuration.selections.find((entry) => entry.projectId === input.projectId && entry.sessionId === input.sessionId);
  const selected = { projectId: input.projectId, sessionId: input.sessionId, instanceId: instance?.id ?? null };
  if (previous) configuration.selections[configuration.selections.indexOf(previous)] = selected;
  else configuration.selections.push(selected);
  return resolveConversationWorkflow(state2, input.projectId, input.sessionId);
}
function selectConversationWorkflowStep(state2, input) {
  textField(input.projectId, "\u9879\u76EE ID");
  textField(input.sessionId, "\u5BF9\u8BDD ID");
  textField(input.stepId, "\u6B65\u9AA4 ID");
  invariant(state2.projects.some((entry) => entry.id === input.projectId), "\u9879\u76EE\u4E0D\u5B58\u5728");
  invariant(!state2.conversationWorkflows?.selections.some((entry) => entry.sessionId === input.sessionId && entry.projectId !== input.projectId), "\u5BF9\u8BDD\u5C5E\u4E8E\u5176\u4ED6\u9879\u76EE");
  const { instance } = currentInstance(state2, input.projectId, input.sessionId);
  invariant(instance, "\u5F53\u524D\u5BF9\u8BDD\u6CA1\u6709\u9009\u62E9\u5DE5\u4F5C\u6D41");
  invariant(!instance.definitionSource || state2.workflowTemplates?.some((template) => template.id === instance.workflowTemplateId), "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u5DF2\u4ECE\u5E93\u4E2D\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u5DE5\u4F5C\u6D41\u6216\u65E0");
  if (instance.version !== input.instanceVersion) throw new WorkforceError("CONFLICT", "\u5DE5\u4F5C\u6D41\u8FDB\u5EA6\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
  const { team, workflow } = installationDefinition(state2, instance);
  invariant(team.status !== "cancelled", "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528");
  invariant(!state2.runs.some((run) => run.conversationWorkflow?.instanceId === instance.id && ["queued", "running", "blocked"].includes(run.status)), "\u5F53\u524D\u5DE5\u4F5C\u6D41\u4ECD\u5728\u6267\u884C\uFF0C\u8BF7\u7B49\u5F85\u672C\u8F6E\u7ED3\u675F\u518D\u5207\u6362\u6B65\u9AA4");
  invariant(workflow.steps.some((step) => step.id === input.stepId), "\u6B65\u9AA4\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5DE5\u4F5C\u6D41");
  instance.currentStepId = input.stepId;
  instance.version++;
  instance.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  return resolveConversationWorkflow(state2, input.projectId, input.sessionId);
}
function validateConversationWorkflowRun(state2, input) {
  const link = input.conversationWorkflow;
  if (!link) return;
  textField(link.instanceId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B");
  textField(link.stepId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
  const instance = state2.conversationWorkflows?.instances.find((entry) => entry.id === link.instanceId && entry.projectId === input.projectId);
  invariant(instance, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
  invariant(!instance.definitionSource || state2.workflowTemplates?.some((template) => template.id === instance.workflowTemplateId), "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u5DF2\u4ECE\u5E93\u4E2D\u79FB\u9664\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u5DE5\u4F5C\u6D41\u6216\u65E0");
  const { team, workflow } = installationDefinition(state2, instance);
  invariant(team.status !== "cancelled", "\u6B64\u5DE5\u4F5C\u6D41\u7684\u9879\u76EE\u56E2\u961F\u5DF2\u505C\u7528");
  const step = workflow.steps.find((entry) => entry.id === link.stepId);
  invariant(step, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u4E0D\u5B58\u5728");
  if (input.parentRunId) {
    const parent = state2.runs.find((entry) => entry.id === input.parentRunId && entry.projectId === input.projectId);
    invariant(parent?.conversationWorkflow?.instanceId === link.instanceId && parent.conversationWorkflow.stepId === link.stepId, "\u5B50\u4EFB\u52A1\u5FC5\u987B\u4FDD\u7559\u539F\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u6B65\u9AA4");
    invariant(team.members.some((entry) => entry.employeeId === input.employeeId), "\u4E0D\u80FD\u59D4\u6D3E\u5DE5\u4F5C\u6D41\u56E2\u961F\u4EE5\u5916\u7684\u4EBA\u5458");
  } else {
    invariant(instance.currentStepId === link.stepId, "\u5F53\u524D\u6B65\u9AA4\u5DF2\u7ECF\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u53D1\u9001\u6D88\u606F");
    invariant(step.employeeId === input.employeeId, "\u6D88\u606F\u5FC5\u987B\u4EA4\u7ED9\u5F53\u524D\u6B65\u9AA4\u8D1F\u8D23\u4EBA");
  }
}
function reviewConversationWorkflowRun(state2, run) {
  const link = run.conversationWorkflow;
  if (!link || run.parentRunId || !run.acceptance) return;
  const instance = state2.conversationWorkflows?.instances.find((entry) => entry.id === link.instanceId && entry.projectId === run.projectId);
  invariant(instance, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u4E0D\u5B58\u5728");
  const { workflow } = installationDefinition(state2, instance);
  const index = workflow.steps.findIndex((entry) => entry.id === link.stepId);
  const step = workflow.steps[index];
  invariant(step && step.employeeId === run.employeeId, "\u53EA\u6709\u6B65\u9AA4\u8D1F\u8D23\u4EBA\u4EA4\u4ED8\u53EF\u4EE5\u66F4\u65B0\u5DE5\u4F5C\u6D41\u8FDB\u5EA6");
  invariant(instance.currentStepId === step.id, "\u5F53\u524D\u6B65\u9AA4\u5DF2\u5207\u6362\uFF0C\u8BF7\u5148\u8FD4\u56DE\u8BE5\u6B65\u9AA4\u518D\u9A8C\u6536\u4EA4\u4ED8");
  invariant(!state2.runs.some((other) => other.id !== run.id && other.conversationWorkflow?.instanceId === instance.id && ["queued", "running", "blocked"].includes(other.status)), "\u5DE5\u4F5C\u6D41\u8FD8\u6709\u6267\u884C\u4E2D\u7684\u4EFB\u52A1\uFF0C\u8BF7\u7B49\u5F85\u672C\u8F6E\u53CA\u59D4\u6D3E\u7ED3\u675F\u540E\u518D\u9A8C\u6536");
  const at = run.acceptance.at;
  if (run.acceptance.decision === "accepted") {
    if (!instance.completions.some((entry) => entry.runId === run.id)) instance.completions.push({ stepId: step.id, runId: run.id, acceptedAt: at });
    if (instance.currentStepId === step.id) {
      const completed = new Set(instance.completions.filter((entry) => !entry.invalidatedAt).map((entry) => entry.stepId));
      const next = workflow.steps.slice(index + 1).find((entry) => !completed.has(entry.id)) ?? workflow.steps.find((entry) => !completed.has(entry.id));
      if (next) instance.currentStepId = next.id;
      else delete instance.currentStepId;
    }
  } else {
    const destination = step.onRejectStepId ?? step.id;
    const returnIndex = workflow.steps.findIndex((entry) => entry.id === destination);
    const invalidated = new Set(workflow.steps.slice(returnIndex).map((entry) => entry.id));
    for (const completion of instance.completions) if (!completion.invalidatedAt && invalidated.has(completion.stepId)) {
      completion.invalidatedAt = at;
      completion.invalidationReason = `\u6B65\u9AA4\u201C${step.name}\u201D\u9A8C\u6536\u672A\u901A\u8FC7\uFF1A${run.id}`;
    }
    if (instance.currentStepId === step.id) instance.currentStepId = destination;
  }
  instance.version++;
  instance.updatedAt = at;
}
function validateConversationWorkflows(state2) {
  const configuration = state2.conversationWorkflows;
  if (configuration === void 0) {
    invariant(!state2.runs.some((run) => run.conversationWorkflow), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u8FD0\u884C\u7F3A\u5C11\u914D\u7F6E");
    return;
  }
  invariant(configuration !== null && typeof configuration === "object" && !Array.isArray(configuration), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u914D\u7F6E\u65E0\u6548");
  for (const key of ["instances", "defaults", "selections"]) invariant(Array.isArray(configuration[key]), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u914D\u7F6E\u5217\u8868\u65E0\u6548");
  const ids = /* @__PURE__ */ new Set();
  const pairs = /* @__PURE__ */ new Set();
  for (const instance of configuration.instances) {
    invariant(instance !== null && typeof instance === "object", "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u65E0\u6548");
    invariant(instance.definitionSource === void 0 || instance.definitionSource === "library", "\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u6765\u6E90\u65E0\u6548");
    for (const key of ["id", "projectId", "workflowTemplateId", "sourceTeamId", "projectTeamId", "workflowId", "createdAt", "updatedAt"]) textField(instance[key], `\u5BF9\u8BDD\u5DE5\u4F5C\u6D41 ${key}`);
    invariant(!ids.has(instance.id), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u91CD\u590D");
    ids.add(instance.id);
    const pair = JSON.stringify([instance.projectId, instance.workflowTemplateId]);
    invariant(!pairs.has(pair), "\u540C\u9879\u76EE\u5DE5\u4F5C\u6D41\u91CD\u590D\u5B89\u88C5");
    pairs.add(pair);
    invariant(state2.projects.some((project) => project.id === instance.projectId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9879\u76EE\u4E0D\u5B58\u5728");
    for (const key of ["version", "workflowTemplateVersion", "sourceTeamVersion"]) invariant(Number.isSafeInteger(instance[key]) && instance[key] > 0, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u7248\u672C\u65E0\u6548");
    invariant(Number.isFinite(Date.parse(instance.createdAt)) && Number.isFinite(Date.parse(instance.updatedAt)), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u65F6\u95F4\u65E0\u6548");
    const { team, workflow } = installationDefinition(state2, instance);
    invariant(team.teamTemplateId === `conversation-workflow:${instance.workflowTemplateId}` && workflow.templateWorkflowId === instance.workflowTemplateId && workflow.templateWorkflowVersion === instance.workflowTemplateVersion, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u51BB\u7ED3\u526F\u672C\u4E0D\u5339\u914D");
    if (instance.currentStepId !== void 0) invariant(workflow.steps.some((step) => step.id === instance.currentStepId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5F53\u524D\u6B65\u9AA4\u4E0D\u5B58\u5728");
    invariant(Array.isArray(instance.completions), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B8C\u6210\u8BB0\u5F55\u65E0\u6548");
    const runs = /* @__PURE__ */ new Set();
    for (const completion of instance.completions) {
      invariant(completion !== null && typeof completion === "object" && !runs.has(completion.runId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B8C\u6210\u8BB0\u5F55\u91CD\u590D");
      runs.add(completion.runId);
      invariant(workflow.steps.some((step) => step.id === completion.stepId), "\u5B8C\u6210\u8BB0\u5F55\u6B65\u9AA4\u4E0D\u5B58\u5728");
      const run = state2.runs.find((entry) => entry.id === completion.runId);
      invariant(run?.projectId === instance.projectId && !run.parentRunId && run.status === "succeeded" && run.acceptance?.decision === "accepted" && run.conversationWorkflow?.instanceId === instance.id && run.conversationWorkflow.stepId === completion.stepId && run.employeeId === workflow.steps.find((step) => step.id === completion.stepId)?.employeeId && completion.acceptedAt === run.acceptance.at && (run.artifacts.length > 0 || Boolean(run.output?.trim())), "\u5B8C\u6210\u8BB0\u5F55\u5FC5\u987B\u5F15\u7528\u8D1F\u8D23\u4EBA\u5DF2\u9A8C\u6536\u4EA4\u4ED8");
      invariant(Number.isFinite(Date.parse(completion.acceptedAt)), "\u6B65\u9AA4\u9A8C\u6536\u65F6\u95F4\u65E0\u6548");
      if (completion.invalidatedAt !== void 0) {
        invariant(Number.isFinite(Date.parse(completion.invalidatedAt)), "\u6B65\u9AA4\u5931\u6548\u65F6\u95F4\u65E0\u6548");
        textField(completion.invalidationReason, "\u6B65\u9AA4\u5931\u6548\u539F\u56E0");
      } else invariant(completion.invalidationReason === void 0, "\u6B65\u9AA4\u5931\u6548\u539F\u56E0\u7F3A\u5C11\u65F6\u95F4");
    }
  }
  const projects = /* @__PURE__ */ new Set();
  for (const entry of configuration.defaults) {
    invariant(entry !== null && typeof entry === "object", "\u9879\u76EE\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u65E0\u6548");
    textField(entry.projectId, "\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u9879\u76EE");
    invariant(!projects.has(entry.projectId) && configuration.instances.some((instance) => instance.id === entry.instanceId && instance.projectId === entry.projectId), "\u9879\u76EE\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u91CD\u590D\u6216\u5F52\u5C5E\u65E0\u6548");
    projects.add(entry.projectId);
  }
  const sessions = /* @__PURE__ */ new Set();
  for (const entry of configuration.selections) {
    invariant(entry !== null && typeof entry === "object", "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9009\u62E9\u65E0\u6548");
    textField(entry.projectId, "\u5BF9\u8BDD\u9879\u76EE");
    textField(entry.sessionId, "\u5BF9\u8BDD ID");
    invariant(!sessions.has(entry.sessionId) && state2.projects.some((project) => project.id === entry.projectId), "\u5BF9\u8BDD\u9009\u62E9\u91CD\u590D\u6216\u9879\u76EE\u4E0D\u5B58\u5728");
    sessions.add(entry.sessionId);
    invariant(entry.instanceId === null || configuration.instances.some((instance) => instance.id === entry.instanceId && instance.projectId === entry.projectId), "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u9009\u62E9\u4E0D\u80FD\u8DE8\u9879\u76EE");
  }
  for (const run of state2.runs) if (run.conversationWorkflow) {
    invariant(!run.workflow && !run.workTaskId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u4E0D\u80FD\u6DF7\u7528\u5176\u4ED6\u6267\u884C\u5668");
    const instance = configuration.instances.find((entry) => entry.id === run.conversationWorkflow.instanceId && entry.projectId === run.projectId);
    invariant(instance, "\u8FD0\u884C\u7684\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5F52\u5C5E\u65E0\u6548");
    const { team, workflow } = installationDefinition(state2, instance);
    invariant(team.members.some((member) => member.employeeId === run.employeeId) && workflow.steps.some((step) => step.id === run.conversationWorkflow.stepId), "\u8FD0\u884C\u7684\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u6216\u4EBA\u5458\u65E0\u6548");
    if (!run.parentRunId) invariant(workflow.steps.find((step) => step.id === run.conversationWorkflow.stepId)?.employeeId === run.employeeId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8D1F\u8D23\u4EBA\u4E0D\u5339\u914D");
    else {
      const parent = state2.runs.find((entry) => entry.id === run.parentRunId);
      invariant(parent?.conversationWorkflow?.instanceId === instance.id && parent.conversationWorkflow.stepId === run.conversationWorkflow.stepId, "\u5BF9\u8BDD\u5DE5\u4F5C\u6D41\u5B50\u4EFB\u52A1\u94FE\u63A5\u4E0D\u5339\u914D");
    }
  }
}

// src/domain/validation.ts
function object3(value, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
}
function list2(value, label) {
  invariant(Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u6570\u7EC4`);
}
function strings3(value, label) {
  list2(value, label);
  value.forEach((v) => textField(v, label));
}
function bool(value, label) {
  invariant(typeof value === "boolean", `${label} \u5FC5\u987B\u4E3A\u5E03\u5C14\u503C`);
}
function integer3(value, label, min = 0, max = Number.MAX_SAFE_INTEGER) {
  invariant(Number.isSafeInteger(value) && value >= min && value <= max, `${label} \u8D85\u51FA\u6709\u6548\u6574\u6570\u8303\u56F4`);
}
function oneOf(value, values, label) {
  invariant(typeof value === "string" && values.includes(value), `${label} \u65E0\u6548`);
}
function timestamp(value, label) {
  textField(value, label);
  invariant(Number.isFinite(Date.parse(value)), `${label} \u65E0\u6548`);
}
function identity2(value, label) {
  object3(value, label);
  textField(value.id, `${label}.id`);
  timestamp(value.createdAt, `${label}.createdAt`);
  timestamp(value.updatedAt, `${label}.updatedAt`);
}
function validateRelativePath(path, label = "\u8DEF\u5F84") {
  textField(path, label);
  invariant(!path.startsWith("/") && !path.includes("\\") && !path.includes("\0") && !/^[A-Za-z]:/.test(path) && !path.split("/").includes(".."), `${label} \u5FC5\u987B\u4E3A\u9879\u76EE\u5185\u76F8\u5BF9\u8DEF\u5F84`);
}
function validateModules(value, ready = false) {
  object3(value, "\u4E03\u6A21\u5757");
  const r = value.responsibilities;
  object3(r, "\u5C97\u4F4D\u804C\u8D23");
  textField(r.mission, "\u5C97\u4F4D\u4F7F\u547D", !ready);
  strings3(r.duties, "\u5C97\u4F4D\u804C\u8D23");
  strings3(r.boundaries, "\u804C\u8D23\u8FB9\u754C");
  if (ready) invariant(r.duties.length > 0, "\u53EF\u8FD0\u884C\u5458\u5DE5\u81F3\u5C11\u9700\u8981\u4E00\u9879\u5C97\u4F4D\u804C\u8D23");
  const c = value.capabilities;
  object3(c, "\u80FD\u529B\u7EC4\u5408");
  list2(c.skills, "\u6280\u80FD");
  list2(c.tools, "\u5DE5\u5177");
  for (const s of c.skills) {
    object3(s, "\u6280\u80FD");
    textField(s.id, "\u6280\u80FD ID");
    textField(s.name, "\u6280\u80FD\u540D\u79F0");
    textField(s.description, "\u6280\u80FD\u63CF\u8FF0", true);
    if (s.usage !== void 0) oneOf(s.usage, ["required", "preferred"], "\u6280\u80FD\u4F7F\u7528\u65B9\u5F0F");
    if (s.useWhen !== void 0) textField(s.useWhen, "\u6280\u80FD\u9002\u7528\u573A\u666F", true);
  }
  for (const t of c.tools) {
    object3(t, "\u5DE5\u5177");
    textField(t.id, "\u5DE5\u5177 ID");
    textField(t.description, "\u5DE5\u5177\u63CF\u8FF0", true);
    if (t.useWhen !== void 0) textField(t.useWhen, "\u5DE5\u5177\u9002\u7528\u573A\u666F", true);
  }
  for (const [key, label] of [["plugins", "\u4F18\u5148\u63D2\u4EF6"], ["mcps", "\u4F18\u5148 MCP"]]) {
    if (c[key] === void 0) continue;
    const entries = c[key];
    list2(entries, label);
    const ids = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      object3(entry, label);
      for (const field of Object.keys(entry)) invariant(["id", "name", "description"].includes(field), `${label} \u5305\u542B\u672A\u652F\u6301\u7684\u5B57\u6BB5\uFF1A${field}`);
      textField(entry.id, `${label} ID`);
      textField(entry.name, `${label}\u540D\u79F0`);
      textField(entry.description, `${label}\u63CF\u8FF0`, true);
      invariant(!ids.has(entry.id), `${label} ID \u91CD\u590D`);
      ids.add(entry.id);
    }
  }
  const m = value.model;
  object3(m, "\u6A21\u578B\u914D\u7F6E");
  oneOf(m.mode, ["inherit", "override"], "\u6A21\u578B\u6A21\u5F0F");
  for (const key of ["provider", "model", "reasoningEffort"]) if (m[key] !== void 0) textField(m[key], `\u6A21\u578B ${key}`);
  if (m.mode === "override") {
    textField(m.provider, "\u6A21\u578B provider");
    textField(m.model, "\u6A21\u578B\u540D\u79F0");
  }
  invariant(!("apiKey" in m) && !("token" in m), "\u6A21\u578B\u914D\u7F6E\u4E0D\u80FD\u4FDD\u5B58\u5BC6\u94A5");
  const k = value.knowledge;
  object3(k, "\u77E5\u8BC6\u4E0E\u8BB0\u5FC6");
  list2(k.sources, "\u77E5\u8BC6\u6765\u6E90");
  bool(k.projectMemory, "\u9879\u76EE\u8BB0\u5FC6");
  bool(k.employeeMemory, "\u5458\u5DE5\u8BB0\u5FC6");
  oneOf(k.memoryWritePolicy, ["explicit-only"], "\u8BB0\u5FC6\u5199\u5165\u7B56\u7565");
  for (const s of k.sources) {
    object3(s, "\u77E5\u8BC6\u6765\u6E90");
    textField(s.id, "\u77E5\u8BC6 ID");
    textField(s.title, "\u77E5\u8BC6\u6807\u9898");
    oneOf(s.kind, ["project-file", "url", "text"], "\u77E5\u8BC6\u7C7B\u578B");
    textField(s.value, "\u77E5\u8BC6\u5185\u5BB9");
    if (s.kind === "project-file") validateRelativePath(s.value);
    if (s.kind === "url") invariant(/^https?:\/\//.test(s.value), "\u77E5\u8BC6\u94FE\u63A5\u5FC5\u987B\u4F7F\u7528 HTTP(S)");
  }
  const p = value.permissions;
  object3(p, "\u6743\u9650");
  strings3(p.allowedTools, "\u5DE5\u5177\u767D\u540D\u5355");
  strings3(p.readPaths, "\u8BFB\u53D6\u8DEF\u5F84");
  strings3(p.writePaths, "\u5199\u5165\u8DEF\u5F84");
  p.readPaths.forEach((v) => validateRelativePath(v));
  p.writePaths.forEach((v) => validateRelativePath(v));
  bool(p.allowShell, "shell \u6743\u9650");
  bool(p.allowNetwork, "\u7F51\u7EDC\u6743\u9650");
  const co = value.collaboration;
  object3(co, "\u534F\u4F5C\u89C4\u5219");
  bool(co.canDelegate, "\u59D4\u6D3E\u5F00\u5173");
  strings3(co.allowedTemplateIds, "\u53EF\u59D4\u6D3E\u6A21\u677F");
  integer3(co.maxDepth, "\u59D4\u6D3E\u6DF1\u5EA6", 0, 16);
  integer3(co.maxConcurrent, "\u5E76\u53D1\u6570", 1, 32);
  strings3(co.escalationRules, "\u5347\u7EA7\u89C4\u5219");
  const d = value.delivery;
  object3(d, "\u4EA4\u4ED8\u6807\u51C6");
  strings3(d.requiredArtifacts, "\u4EA4\u4ED8\u7269");
  strings3(d.acceptanceCriteria, "\u9A8C\u6536\u6807\u51C6");
  bool(d.reviewRequired, "\u9700\u8981\u9A8C\u6536");
}
function validateHierarchy(nodes, label) {
  const parents = /* @__PURE__ */ new Map();
  for (const n of nodes) {
    invariant(!parents.has(n.id), `${label} ID \u91CD\u590D`);
    parents.set(n.id, n.parent);
  }
  for (const node of nodes) {
    const seen = /* @__PURE__ */ new Set();
    let current2 = node.id;
    while (current2 !== void 0) {
      invariant(parents.has(current2), `${label} \u4E0A\u7EA7\u4E0D\u5B58\u5728`);
      invariant(!seen.has(current2), `${label} \u6C47\u62A5\u5173\u7CFB\u5B58\u5728\u5FAA\u73AF`);
      seen.add(current2);
      current2 = parents.get(current2);
    }
  }
}
function validateState(value) {
  object3(value, "\u5B58\u50A8");
  invariant(value.schemaVersion === 1, "\u4E0D\u652F\u6301\u7684\u5B58\u50A8\u683C\u5F0F\u7248\u672C");
  integer3(value.revision, "revision");
  for (const key of ["templates", "teams", "projects", "employees", "memories", "runs"]) {
    list2(value[key], key);
    const ids = /* @__PURE__ */ new Set();
    for (const entry of value[key]) {
      identity2(entry, key);
      invariant(!ids.has(entry.id), `${key} ID \u91CD\u590D`);
      ids.add(entry.id);
    }
  }
  const state2 = value;
  if (state2.workflowTemplates !== void 0) validateWorkflowTemplates(state2.workflowTemplates);
  for (const workflow of state2.workflowTemplates ?? []) for (const member of workflow.team?.members ?? []) invariant(state2.templates.some((template) => template.id === member.templateId), "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458\u7684\u6A21\u677F\u4E0D\u5B58\u5728");
  if (state2.importReceipts !== void 0) {
    list2(state2.importReceipts, "\u5BFC\u5165\u56DE\u6267");
    const requests = /* @__PURE__ */ new Set();
    for (const receipt of state2.importReceipts) {
      object3(receipt, "\u5BFC\u5165\u56DE\u6267");
      textField(receipt.requestId, "\u5BFC\u5165\u8BF7\u6C42");
      invariant(!requests.has(receipt.requestId), "\u5BFC\u5165\u8BF7\u6C42\u91CD\u590D");
      requests.add(receipt.requestId);
      textField(receipt.fingerprint, "\u5BFC\u5165\u6458\u8981");
      invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u5BFC\u5165\u6458\u8981\u65E0\u6548");
      timestamp(receipt.createdAt, "\u5BFC\u5165\u65F6\u95F4");
      object3(receipt.result, "\u5BFC\u5165\u7ED3\u679C");
      textField(receipt.result.rootId, "\u5BFC\u5165\u6839\u5BF9\u8C61");
      oneOf(receipt.result.scope, ["template", "project"], "\u5BFC\u5165\u8303\u56F4");
      oneOf(receipt.result.kind, ["employee", "team", "workflow"], "\u5BFC\u5165\u7C7B\u578B");
      for (const key of ["templateIds", "teamIds", "workflowTemplateIds", "employeeIds", "projectTeamIds", "warnings"]) strings3(receipt.result[key], key);
    }
  }
  if (state2.staffingBatches !== void 0) {
    list2(state2.staffingBatches, "\u521B\u5EFA\u8BF7\u6C42\u8BB0\u5F55");
    const requests = /* @__PURE__ */ new Set();
    for (const receipt of state2.staffingBatches) {
      object3(receipt, "\u521B\u5EFA\u8BF7\u6C42\u8BB0\u5F55");
      textField(receipt.requestId, "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6");
      invariant(!requests.has(receipt.requestId), "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6\u91CD\u590D");
      requests.add(receipt.requestId);
      textField(receipt.projectId, "\u521B\u5EFA\u8BF7\u6C42\u9879\u76EE");
      invariant(state2.projects.some((project) => project.id === receipt.projectId), "\u521B\u5EFA\u8BF7\u6C42\u9879\u76EE\u4E0D\u5B58\u5728");
      textField(receipt.fingerprint, "\u521B\u5EFA\u8BF7\u6C42\u6458\u8981");
      invariant(/^[a-f0-9]{64}$/.test(receipt.fingerprint), "\u521B\u5EFA\u8BF7\u6C42\u6458\u8981\u65E0\u6548");
      strings3(receipt.employeeIds, "\u5DF2\u521B\u5EFA\u5458\u5DE5");
      invariant(receipt.employeeIds.length > 0 && new Set(receipt.employeeIds).size === receipt.employeeIds.length, "\u521B\u5EFA\u8BF7\u6C42\u5458\u5DE5\u6807\u8BC6\u65E0\u6548");
      timestamp(receipt.createdAt, "\u521B\u5EFA\u8BF7\u6C42\u65F6\u95F4");
    }
  }
  for (const t of state2.templates) {
    textField(t.name, "\u6A21\u677F\u540D\u79F0");
    textField(t.description, "\u6A21\u677F\u63CF\u8FF0", true);
    integer3(t.version, "\u6A21\u677F\u7248\u672C", 1);
    oneOf(t.status, ["draft", "ready", "archived"], "\u6A21\u677F\u72B6\u6001");
    validateModules(t.modules, t.status === "ready");
  }
  for (const t of state2.teams) {
    textField(t.name, "\u56E2\u961F\u540D\u79F0");
    textField(t.description, "\u56E2\u961F\u63CF\u8FF0", true);
    integer3(t.version, "\u56E2\u961F\u7248\u672C", 1);
    list2(t.members, "\u56E2\u961F\u6210\u5458");
    for (const m of t.members) {
      object3(m, "\u56E2\u961F\u6210\u5458");
      textField(m.memberId, "\u6210\u5458 ID");
      textField(m.templateId, "\u6210\u5458\u6A21\u677F");
      invariant(state2.templates.some((t2) => t2.id === m.templateId), "\u56E2\u961F\u5F15\u7528\u7684\u6A21\u677F\u4E0D\u5B58\u5728");
      if (m.name !== void 0) textField(m.name, "\u6210\u5458\u540D\u79F0");
      if (m.reportsTo !== void 0) textField(m.reportsTo, "\u4E0A\u7EA7\u6210\u5458");
    }
    validateHierarchy(t.members.map((m) => ({ id: m.memberId, ...m.reportsTo ? { parent: m.reportsTo } : {} })), "\u56E2\u961F");
  }
  for (const employee of state2.employees) if (employee.legacyTeamKnowledgeEnabled !== void 0) bool(employee.legacyTeamKnowledgeEnabled, "\u5386\u53F2\u56E2\u961F\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
  for (const team of state2.teams) if (team.knowledgeEnabled !== void 0) bool(team.knowledgeEnabled, "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
  for (const team of state2.teams) if (team.workflows !== void 0) {
    validateWorkflows(team.workflows, "memberId", new Set(team.members.map((member) => member.memberId)));
    for (const flow of team.workflows) {
      if (flow.sourceTemplateId !== void 0) textField(flow.sourceTemplateId, "\u6765\u6E90\u901A\u7528\u5DE5\u4F5C\u6D41");
      if (flow.sourceTemplateVersion !== void 0) integer3(flow.sourceTemplateVersion, "\u6765\u6E90\u5DE5\u4F5C\u6D41\u7248\u672C", 1);
    }
  }
  for (const p of state2.projects) {
    textField(p.name, "\u9879\u76EE\u540D\u79F0");
    textField(p.rootPath, "\u9879\u76EE\u76EE\u5F55");
    invariant(/^(?:\/|[A-Za-z]:[\\/]|\\\\[^\\]+\\[^\\]+)/.test(p.rootPath), "\u9879\u76EE\u76EE\u5F55\u5FC5\u987B\u4E3A\u7EDD\u5BF9\u8DEF\u5F84");
  }
  for (const e of state2.employees) {
    textField(e.name, "\u5458\u5DE5\u540D\u79F0");
    textField(e.templateId, "\u5458\u5DE5\u6A21\u677F");
    textField(e.templateName, "\u6A21\u677F\u540D\u79F0");
    integer3(e.version, "\u5458\u5DE5\u7248\u672C", 1);
    integer3(e.templateVersion, "\u5458\u5DE5\u6A21\u677F\u7248\u672C", 1);
    invariant(state2.projects.some((p) => p.id === e.projectId), "\u5458\u5DE5\u9879\u76EE\u4E0D\u5B58\u5728");
    oneOf(e.status, ["active", "paused"], "\u5458\u5DE5\u72B6\u6001");
    validateModules(e.modules, e.status === "active");
    if (e.managerId !== void 0) textField(e.managerId, "\u5458\u5DE5\u4E0A\u7EA7");
    if (e.teamInstanceId !== void 0) textField(e.teamInstanceId, "\u56E2\u961F\u5B9E\u4F8B");
    if (e.importReview !== void 0) {
      object3(e.importReview, "\u5BFC\u5165\u590D\u6838");
      timestamp(e.importReview.importedAt, "\u5BFC\u5165\u65F6\u95F4");
      validateModules({ ...e.modules, permissions: e.importReview.requestedPermissions });
    }
  }
  for (const p of state2.projects) validateHierarchy(state2.employees.filter((e) => e.projectId === p.id).map((e) => ({ id: e.id, ...e.managerId ? { parent: e.managerId } : {} })), "\u9879\u76EE\u5458\u5DE5");
  if (state2.projectTeams !== void 0) {
    list2(state2.projectTeams, "\u9879\u76EE\u56E2\u961F");
    const ids = /* @__PURE__ */ new Set();
    const installations = /* @__PURE__ */ new Set();
    const assigned = /* @__PURE__ */ new Set();
    for (const team of state2.projectTeams) {
      identity2(team, "\u9879\u76EE\u56E2\u961F");
      textField(team.projectId, "\u56E2\u961F\u9879\u76EE");
      textField(team.teamTemplateId, "\u6765\u6E90\u56E2\u961F");
      textField(team.name, "\u56E2\u961F\u540D\u79F0");
      integer3(team.teamTemplateVersion, "\u56E2\u961F\u6A21\u677F\u7248\u672C", 1);
      if (team.version !== void 0) integer3(team.version, "\u9879\u76EE\u56E2\u961F\u7248\u672C", 1);
      if (team.knowledgeEnabled !== void 0) bool(team.knowledgeEnabled, "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173");
      if (team.status !== void 0) oneOf(team.status, ["active", "cancelled"], "\u9879\u76EE\u56E2\u961F\u72B6\u6001");
      invariant(!ids.has(team.id), "\u9879\u76EE\u56E2\u961F ID \u91CD\u590D");
      ids.add(team.id);
      const key = JSON.stringify([team.projectId, team.teamTemplateId]);
      invariant(!installations.has(key), "\u6B64\u9879\u76EE\u5DF2\u7ECF\u914D\u7F6E\u8BE5\u56E2\u961F");
      installations.add(key);
      invariant(state2.projects.some((project) => project.id === team.projectId), "\u56E2\u961F\u9879\u76EE\u4E0D\u5B58\u5728");
      list2(team.members, "\u9879\u76EE\u56E2\u961F\u6210\u5458");
      invariant(team.members.length > 0, "\u9879\u76EE\u56E2\u961F\u4E0D\u80FD\u4E3A\u7A7A");
      const memberIds = /* @__PURE__ */ new Set();
      const employeeIds = /* @__PURE__ */ new Set();
      for (const member of team.members) {
        object3(member, "\u9879\u76EE\u56E2\u961F\u6210\u5458");
        textField(member.memberId, "\u56E2\u961F\u6210\u5458");
        textField(member.employeeId, "\u9879\u76EE\u5458\u5DE5");
        invariant(!memberIds.has(member.memberId) && !assigned.has(member.employeeId), "\u9879\u76EE\u56E2\u961F\u6210\u5458\u91CD\u590D");
        memberIds.add(member.memberId);
        employeeIds.add(member.employeeId);
        assigned.add(member.employeeId);
        invariant(state2.employees.some((employee) => employee.id === member.employeeId && employee.projectId === team.projectId && employee.teamInstanceId === team.id), "\u56E2\u961F\u5458\u5DE5\u5FC5\u987B\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE\u56E2\u961F");
      }
      validateWorkflows(team.workflows, "employeeId", employeeIds);
      if (team.status === "cancelled") {
        timestamp(team.cancelledAt, "\u56E2\u961F\u53D6\u6D88\u65F6\u95F4");
        strings3(team.resumeEmployeeIds, "\u6062\u590D\u5458\u5DE5");
        invariant(new Set(team.resumeEmployeeIds).size === team.resumeEmployeeIds.length && team.resumeEmployeeIds.every((id) => employeeIds.has(id)), "\u56E2\u961F\u6062\u590D\u5458\u5DE5\u65E0\u6548");
        invariant(team.members.every((member) => state2.employees.find((employee) => employee.id === member.employeeId)?.status === "paused"), "\u56E2\u961F\u5DF2\u53D6\u6D88\uFF0C\u8BF7\u5148\u6062\u590D\u56E2\u961F\u518D\u542F\u7528\u5458\u5DE5");
        invariant(!state2.workflowRuns?.some((flow) => flow.projectTeamId === team.id && !["succeeded", "cancelled"].includes(flow.status)), "\u53D6\u6D88\u56E2\u961F\u5FC5\u987B\u540C\u65F6\u505C\u6B62\u5DE5\u4F5C\u6D41");
      } else invariant(team.cancelledAt === void 0 && team.resumeEmployeeIds === void 0, "\u6D3B\u52A8\u56E2\u961F\u4E0D\u80FD\u4FDD\u7559\u53D6\u6D88\u72B6\u6001");
    }
  }
  for (const m of state2.memories) {
    textField(m.title, "\u8BB0\u5FC6\u6807\u9898");
    textField(m.content, "\u8BB0\u5FC6\u5185\u5BB9");
    integer3(m.version, "\u8BB0\u5FC6\u7248\u672C", 1);
    timestamp(m.verifiedAt, "\u8BB0\u5FC6\u6838\u9A8C\u65F6\u95F4");
    invariant(state2.projects.some((p) => p.id === m.projectId), "\u8BB0\u5FC6\u9879\u76EE\u4E0D\u5B58\u5728");
    oneOf(m.scope, ["project", "employee"], "\u8BB0\u5FC6\u8303\u56F4");
    if (m.scope === "employee") invariant(state2.employees.some((e) => e.id === m.employeeId && e.projectId === m.projectId), "\u5458\u5DE5\u8BB0\u5FC6\u4E0D\u80FD\u8DE8\u9879\u76EE");
    else invariant(m.employeeId === void 0, "\u9879\u76EE\u8BB0\u5FC6\u4E0D\u80FD\u6307\u5B9A\u79C1\u6709\u5458\u5DE5");
    object3(m.source, "\u8BB0\u5FC6\u6765\u6E90");
    oneOf(m.source.kind, ["user-confirmed", "project-file", "accepted-artifact"], "\u8BB0\u5FC6\u6765\u6E90\u7C7B\u578B");
    if (m.source.kind === "user-confirmed") textField(m.source.reference, "\u7528\u6237\u786E\u8BA4\u4F9D\u636E");
    else if (m.source.kind === "project-file") validateRelativePath(m.source.path, "\u8BB0\u5FC6\u6765\u6E90\u6587\u4EF6");
    else {
      const source = m.source;
      textField(source.runId, "\u6765\u6E90\u4EFB\u52A1");
      textField(source.artifactId, "\u6765\u6E90\u4EA4\u4ED8\u7269");
      const run = state2.runs.find((r) => r.id === source.runId);
      invariant(run?.projectId === m.projectId && run.status === "succeeded" && run.acceptance?.decision === "accepted" && run.artifacts.some((a) => a.id === source.artifactId), "\u8BB0\u5FC6\u5FC5\u987B\u5F15\u7528\u672C\u9879\u76EE\u5DF2\u9A8C\u6536\u4EA4\u4ED8\u7269");
    }
  }
  for (const r of state2.runs) {
    textField(r.request, "\u5DE5\u4F5C\u8BF7\u6C42");
    integer3(r.version, "\u5DE5\u4F5C\u7248\u672C", 1);
    oneOf(r.status, ["queued", "running", "blocked", "awaiting-review", "succeeded", "failed", "cancelled"], "\u5DE5\u4F5C\u72B6\u6001");
    invariant(state2.employees.some((e) => e.id === r.employeeId && e.projectId === r.projectId), "\u5DE5\u4F5C\u6240\u5C5E\u5458\u5DE5\u6216\u9879\u76EE\u65E0\u6548");
    identity2(r.employeeSnapshot, "\u5458\u5DE5\u5FEB\u7167");
    invariant(r.employeeSnapshot.id === r.employeeId && r.employeeSnapshot.projectId === r.projectId, "\u5DE5\u4F5C\u5458\u5DE5\u5FEB\u7167\u4E0D\u5339\u914D");
    validateModules(r.employeeSnapshot.modules, true);
    integer3(r.employeeSnapshot.version, "\u5FEB\u7167\u7248\u672C", 1);
    if (r.parentRunId !== void 0) invariant(r.parentRunId !== r.id && state2.runs.some((p) => p.id === r.parentRunId && p.projectId === r.projectId), "\u7236\u5DE5\u4F5C\u4E0D\u80FD\u8DE8\u9879\u76EE\u6216\u6307\u5411\u81EA\u8EAB");
    list2(r.artifacts, "\u4EA4\u4ED8\u7269");
    const ids = /* @__PURE__ */ new Set();
    for (const a of r.artifacts) {
      object3(a, "\u4EA4\u4ED8\u7269");
      textField(a.id, "\u4EA4\u4ED8\u7269 ID");
      invariant(!ids.has(a.id), "\u4EA4\u4ED8\u7269 ID \u91CD\u590D");
      ids.add(a.id);
      textField(a.title, "\u4EA4\u4ED8\u7269\u6807\u9898");
      invariant(a.path !== void 0 || a.content !== void 0, "\u4EA4\u4ED8\u7269\u9700\u8981\u6587\u4EF6\u8DEF\u5F84\u6216\u6587\u672C\u5185\u5BB9");
      if (a.path !== void 0) validateRelativePath(a.path, "\u4EA4\u4ED8\u7269\u8DEF\u5F84");
      if (a.content !== void 0) textField(a.content, "\u4EA4\u4ED8\u7269\u5185\u5BB9", true);
    }
    for (const key of ["sessionId", "output", "error"]) if (r[key] !== void 0) textField(r[key], `\u5DE5\u4F5C ${key}`, key !== "sessionId");
    if (r.usage !== void 0) {
      object3(r.usage, "\u7528\u91CF");
      integer3(r.usage.inputTokens, "\u672A\u547D\u4E2D\u8F93\u5165 token");
      integer3(r.usage.outputTokens, "\u8F93\u51FA token");
      for (const field of ["cacheReadTokens", "cacheWriteTokens", "reasoningTokens", "totalTokens", "modelCalls", "reportedCalls"]) if (r.usage[field] !== void 0) integer3(r.usage[field], `\u7528\u91CF ${field}`);
      if (r.usage.modelCalls !== void 0 && r.usage.reportedCalls !== void 0) invariant(r.usage.reportedCalls <= r.usage.modelCalls, "\u5DF2\u62A5\u544A\u6A21\u578B\u8C03\u7528\u4E0D\u80FD\u8D85\u8FC7\u603B\u8C03\u7528");
    }
    if (r.activity !== void 0) {
      object3(r.activity, "\u8FD0\u884C\u9636\u6BB5");
      oneOf(r.activity.stage, ["preparing-model", "preparing-knowledge", "preparing-skills", "requesting", "streaming", "tools"], "\u8FD0\u884C\u9636\u6BB5");
      timestamp(r.activity.since, "\u9636\u6BB5\u5F00\u59CB\u65F6\u95F4");
    }
    if (r.startedAt !== void 0) timestamp(r.startedAt, "\u5F00\u59CB\u65F6\u95F4");
    if (r.finishedAt !== void 0) timestamp(r.finishedAt, "\u7ED3\u675F\u65F6\u95F4");
    if (r.acceptance !== void 0) {
      object3(r.acceptance, "\u9A8C\u6536");
      oneOf(r.acceptance.decision, ["accepted", "rejected"], "\u9A8C\u6536\u7ED3\u8BBA");
      textField(r.acceptance.reviewer, "\u9A8C\u6536\u4EBA");
      textField(r.acceptance.note, "\u9A8C\u6536\u5907\u6CE8", true);
      timestamp(r.acceptance.at, "\u9A8C\u6536\u65F6\u95F4");
    }
    if (r.status === "succeeded") {
      if (r.conversationEmployee?.mode === "consult") invariant(r.acceptance === void 0 && r.artifacts.length === 0, "\u54A8\u8BE2\u4E0D\u80FD\u5305\u542B\u5DE5\u4F5C\u4EA4\u4ED8\u6216\u9A8C\u6536\u8BB0\u5F55");
      else invariant(r.acceptance?.decision === "accepted", "\u5DE5\u4F5C\u5FC5\u987B\u9A8C\u6536\u540E\u624D\u80FD\u6210\u529F");
    }
  }
  validateHierarchy(state2.runs.map((r) => ({ id: r.id, ...r.parentRunId ? { parent: r.parentRunId } : {} })), "\u5DE5\u4F5C");
  validateWorkflowRuns(state2);
  validateProjectWork(state2);
  validateConversationWorkflows(state2);
  validateConversationEmployees(state2);
}

// src/domain/library-order.ts
function reorderLibrary(state2, input) {
  invariant(input && typeof input === "object" && ["employee", "team", "workflow"].includes(input.kind), "\u6392\u5E8F\u5BF9\u8C61\u5FC5\u987B\u4E3A\u81EA\u7531\u804C\u4E1A\u4EBA\u5E93\u3001\u56E2\u961F\u6216\u5DE5\u4F5C\u6D41");
  const rows = input.kind === "employee" ? state2.templates.filter((row) => row.status !== "archived") : input.kind === "team" ? state2.teams : state2.workflowTemplates ?? [];
  invariant(Array.isArray(input.orderedIds) && input.orderedIds.every((id) => typeof id === "string"), "\u6392\u5E8F\u5FC5\u987B\u63D0\u4F9B\u5B8C\u6574 ID \u5217\u8868");
  const ids = new Set(input.orderedIds);
  invariant(ids.size === input.orderedIds.length && ids.size === rows.length && rows.every((row) => ids.has(row.id)), "\u6392\u5E8F\u5217\u8868\u5DF2\u6539\u53D8\u6216\u5305\u542B\u91CD\u590D\u3001\u7F3A\u5931\u3001\u8DE8\u5E93\u8BB0\u5F55\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
  const byId = new Map(rows.map((row) => [row.id, row]));
  if (input.kind === "employee") {
    let index = 0;
    state2.templates = state2.templates.map((row) => row.status === "archived" ? row : byId.get(input.orderedIds[index++]));
  } else if (input.kind === "team") state2.teams = input.orderedIds.map((id) => byId.get(id));
  else if (state2.workflowTemplates) state2.workflowTemplates = input.orderedIds.map((id) => byId.get(id));
}

// src/domain/transfer.ts
import { createHash, randomUUID as randomUUID2 } from "node:crypto";

// src/domain/transfer-types.ts
var MAX_TRANSFER_BYTES = 1048576;

// src/domain/transfer-validation.ts
var forbidden = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function scan(value, depth = 0, budget = { nodes: 0 }) {
  invariant(depth <= 35 && ++budget.nodes <= 4e4, "\u5BFC\u5165\u6587\u6863\u5C42\u7EA7\u6216\u5BF9\u8C61\u6570\u91CF\u8D85\u51FA\u4E0A\u9650");
  if (value === null || typeof value === "boolean" || typeof value === "string") return;
  if (typeof value === "number") {
    invariant(Number.isFinite(value), "\u5BFC\u5165\u6587\u6863\u5FC5\u987B\u662F\u6709\u6548 JSON");
    return;
  }
  invariant(typeof value === "object", "\u5BFC\u5165\u6587\u6863\u53EA\u80FD\u5305\u542B JSON \u503C");
  invariant(Array.isArray(value) || Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null, "\u5BFC\u5165\u6587\u6863\u5305\u542B\u975E\u6CD5\u5BF9\u8C61");
  for (const [key, entry] of Object.entries(value)) {
    invariant(!forbidden.has(key), "\u5BFC\u5165\u6587\u6863\u5305\u542B\u4E0D\u5B89\u5168\u7684\u5BF9\u8C61\u952E");
    scan(entry, depth + 1, budget);
  }
}
function keys(value, allowed, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} \u5FC5\u987B\u4E3A\u5BF9\u8C61`);
  for (const key of Object.keys(value)) invariant(allowed.includes(key), `${label} \u5305\u542B\u672A\u652F\u6301\u7684\u5B57\u6BB5\uFF1A${key}`);
}
function array2(value, label) {
  invariant(Array.isArray(value) && value.length <= 500, `${label} \u6570\u91CF\u8D85\u51FA\u4E0A\u9650`);
}
function modules(value) {
  keys(value, ["responsibilities", "capabilities", "model", "knowledge", "permissions", "collaboration", "delivery"], "\u4E03\u6A21\u5757");
  keys(value.responsibilities, ["mission", "duties", "boundaries"], "\u5C97\u4F4D\u804C\u8D23");
  keys(value.capabilities, ["skills", "tools", "plugins", "mcps"], "\u4E13\u4E1A\u80FD\u529B");
  array2(value.capabilities.skills, "\u6280\u80FD");
  for (const skill of value.capabilities.skills) keys(skill, ["id", "name", "description", "usage", "useWhen"], "\u6280\u80FD");
  array2(value.capabilities.tools, "\u5DE5\u5177");
  for (const tool of value.capabilities.tools) keys(tool, ["id", "description", "useWhen"], "\u5DE5\u5177");
  for (const [key, label] of [["plugins", "\u4F18\u5148\u63D2\u4EF6"], ["mcps", "\u4F18\u5148 MCP"]]) {
    const entries = value.capabilities[key];
    if (entries !== void 0) {
      array2(entries, label);
      for (const entry of entries) keys(entry, ["id", "name", "description"], label);
    }
  }
  keys(value.model, ["mode", "provider", "model", "reasoningEffort"], "\u6A21\u578B\u58F0\u660E");
  keys(value.knowledge, ["sources", "projectMemory", "employeeMemory", "memoryWritePolicy"], "\u77E5\u8BC6\u58F0\u660E");
  array2(value.knowledge.sources, "\u77E5\u8BC6\u6765\u6E90");
  for (const source of value.knowledge.sources) {
    keys(source, ["id", "title", "kind", "value"], "\u77E5\u8BC6\u6765\u6E90");
    if (source.kind === "url" && typeof source.value === "string") {
      let url;
      try {
        url = new URL(source.value);
      } catch {
        throw new Error("\u77E5\u8BC6\u94FE\u63A5\u65E0\u6548");
      }
      invariant(!url.username && !url.password && ![...url.searchParams.keys()].some((key) => /token|secret|password|api[_-]?key|credential|signature/i.test(key)), "\u5BFC\u5165\u6587\u6863\u4E0D\u80FD\u5305\u542B\u5E26\u51ED\u636E\u7684\u77E5\u8BC6\u94FE\u63A5");
    }
  }
  keys(value.permissions, ["allowedTools", "readPaths", "writePaths", "allowShell", "allowNetwork"], "\u6743\u9650\u58F0\u660E");
  keys(value.collaboration, ["canDelegate", "allowedTemplateIds", "maxDepth", "maxConcurrent", "escalationRules"], "\u534F\u4F5C\u58F0\u660E");
  keys(value.delivery, ["requiredArtifacts", "acceptanceCriteria", "reviewRequired"], "\u4EA4\u4ED8\u58F0\u660E");
}
var identity3 = ["id", "name", "version", "createdAt", "updatedAt"];
var stepKeys = ["id", "name", "instruction", "inputs", "outputs", "acceptanceCriteria", "timeoutMs", "onRejectStepId"];
function workflows(value, assignee) {
  array2(value, "\u6D41\u7A0B");
  for (const flow of value) {
    keys(flow, ["id", "name", "version", "maxAttempts", ...assignee === "employeeId" ? ["templateWorkflowId", "templateWorkflowVersion"] : ["sourceTemplateId", "sourceTemplateVersion"], "steps"], "\u6D41\u7A0B");
    array2(flow.steps, "\u6B65\u9AA4");
    for (const step of flow.steps) keys(step, [...stepKeys, assignee], "\u6B65\u9AA4");
  }
}
function parseTransfer(input) {
  let value;
  if (typeof input === "string") {
    invariant(new TextEncoder().encode(input).byteLength <= MAX_TRANSFER_BYTES, "\u5BFC\u5165\u6587\u4EF6\u5927\u5C0F\u8D85\u51FA 1 MiB \u4E0A\u9650");
    try {
      value = JSON.parse(input);
    } catch {
      invariant(false, "\u5BFC\u5165\u6587\u4EF6\u4E0D\u662F\u6709\u6548 JSON");
    }
  } else value = input;
  scan(value);
  invariant(new TextEncoder().encode(JSON.stringify(value)).byteLength <= MAX_TRANSFER_BYTES, "\u5BFC\u5165\u6587\u4EF6\u5927\u5C0F\u8D85\u51FA 1 MiB \u4E0A\u9650");
  keys(value, ["format", "formatVersion", "scope", "kind", "root", "exportedAt", "data"], "\u5BFC\u5165\u683C\u5F0F");
  invariant(value.format === "graph_horses" && value.formatVersion === 1, "\u4E0D\u652F\u6301\u7684 graph_horses \u683C\u5F0F\u6216\u683C\u5F0F\u7248\u672C");
  invariant(value.scope === "template" || value.scope === "project", "\u5BFC\u5165\u8303\u56F4\u65E0\u6548");
  invariant(["employee", "team", "workflow"].includes(String(value.kind)), "\u5BFC\u5165\u7C7B\u578B\u65E0\u6548");
  invariant(typeof value.exportedAt === "string" && Number.isFinite(Date.parse(value.exportedAt)), "\u5BFC\u51FA\u65F6\u95F4\u65E0\u6548");
  keys(value.root, ["id", "teamId"], "\u6839\u5BF9\u8C61");
  invariant(typeof value.root.id === "string" && value.root.id.length > 0, "\u6839\u5BF9\u8C61 ID \u65E0\u6548");
  if (value.root.teamId !== void 0) invariant(typeof value.root.teamId === "string" && value.root.teamId.length > 0, "\u6839\u56E2\u961F ID \u65E0\u6548");
  keys(value.data, ["templates", "teams", "workflowTemplates", "employees", "projectTeams"], "\u5BFC\u5165\u5185\u5BB9");
  for (const key of ["templates", "teams", "workflowTemplates", "employees", "projectTeams"]) array2(value.data[key], key);
  const bundle = value;
  for (const template of bundle.data.templates) {
    keys(template, [...identity3, "description", "status", "modules"], "\u804C\u4E1A\u4EBA\u6A21\u677F");
    modules(template.modules);
  }
  for (const team of bundle.data.teams) {
    keys(team, [...identity3, "description", "knowledgeEnabled", "members", "workflows"], "\u56E2\u961F\u6A21\u677F");
    array2(team.members, "\u56E2\u961F\u6210\u5458");
    for (const member of team.members) keys(member, ["memberId", "templateId", "name", "reportsTo"], "\u56E2\u961F\u6210\u5458");
    if (team.workflows !== void 0) workflows(team.workflows, "memberId");
  }
  for (const workflow of bundle.data.workflowTemplates) {
    keys(workflow, [...identity3, "description", "roles", "steps", "maxAttempts", "team"], "\u901A\u7528\u5DE5\u4F5C\u6D41");
    if (workflow.team !== void 0) {
      keys(workflow.team, ["sourceTeamId", "sourceTeamVersion", "name", "knowledgeEnabled", "members"], "\u5DE5\u4F5C\u6D41\u56E2\u961F");
      array2(workflow.team.members, "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458");
      for (const member of workflow.team.members) keys(member, ["memberId", "templateId", "name", "reportsTo"], "\u5DE5\u4F5C\u6D41\u56E2\u961F\u6210\u5458");
    }
    array2(workflow.roles, "\u6D41\u7A0B\u5C97\u4F4D");
    for (const role of workflow.roles) keys(role, ["id", "name", "description", "memberId"], "\u6D41\u7A0B\u5C97\u4F4D");
    array2(workflow.steps, "\u6D41\u7A0B\u6B65\u9AA4");
    for (const step of workflow.steps) keys(step, [...stepKeys, "roleId"], "\u6D41\u7A0B\u6B65\u9AA4");
  }
  for (const employee of bundle.data.employees) {
    keys(employee, [...identity3, "templateId", "templateName", "templateVersion", "modules", "managerId", "teamInstanceId"], "\u9879\u76EE\u804C\u4E1A\u4EBA");
    modules(employee.modules);
  }
  for (const team of bundle.data.projectTeams) {
    keys(team, [...identity3, "teamTemplateId", "teamTemplateVersion", "knowledgeEnabled", "members", "workflows"], "\u9879\u76EE\u56E2\u961F");
    array2(team.members, "\u9879\u76EE\u6210\u5458");
    for (const member of team.members) keys(member, ["memberId", "employeeId"], "\u9879\u76EE\u6210\u5458");
    workflows(team.workflows, "employeeId");
  }
  const projectId = "transfer-validation-project";
  validateState({
    schemaVersion: 1,
    revision: 0,
    templates: bundle.data.templates,
    teams: bundle.data.teams,
    workflowTemplates: bundle.data.workflowTemplates,
    projects: bundle.scope === "project" ? [{ id: projectId, name: "\u672C\u5730\u6821\u9A8C", rootPath: "/", createdAt: bundle.exportedAt, updatedAt: bundle.exportedAt }] : [],
    employees: bundle.data.employees.map((employee) => ({ ...employee, projectId, status: "paused" })),
    projectTeams: bundle.data.projectTeams.map((team) => ({ ...team, projectId, status: "active" })),
    memories: [],
    runs: []
  });
  if (bundle.scope === "template") invariant(bundle.data.employees.length === 0 && bundle.data.projectTeams.length === 0, "\u6A21\u677F\u6587\u6863\u4E0D\u80FD\u5305\u542B\u9879\u76EE\u5B9E\u4F8B");
  const templates = new Set(bundle.data.templates.map((template) => template.id));
  const teams = new Map(bundle.data.teams.map((team) => [team.id, team]));
  const workflowTemplates = new Set(bundle.data.workflowTemplates.map((workflow) => workflow.id));
  for (const entry of [...bundle.data.templates, ...bundle.data.employees]) {
    for (const id of entry.modules.collaboration.allowedTemplateIds) invariant(templates.has(id), "\u534F\u4F5C\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  for (const employee of bundle.data.employees) {
    invariant(templates.has(employee.templateId), "\u9879\u76EE\u804C\u4E1A\u4EBA\u7684\u6765\u6E90\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
    if (employee.teamInstanceId !== void 0) invariant(bundle.data.projectTeams.some((team) => team.id === employee.teamInstanceId && team.members.some((member) => member.employeeId === employee.id)), "\u9879\u76EE\u804C\u4E1A\u4EBA\u7684\u56E2\u961F\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  for (const team of bundle.data.teams) for (const flow of team.workflows ?? []) if (flow.sourceTemplateId !== void 0) invariant(workflowTemplates.has(flow.sourceTemplateId), "\u6D41\u7A0B\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
  for (const team of bundle.data.projectTeams) {
    const source = teams.get(team.teamTemplateId);
    invariant(source, "\u9879\u76EE\u56E2\u961F\u6765\u6E90\u6A21\u677F\u5F15\u7528\u4E0D\u5B8C\u6574");
    for (const member of team.members) invariant(source.members.some((entry) => entry.memberId === member.memberId), "\u9879\u76EE\u56E2\u961F\u6210\u5458\u5C97\u4F4D\u5F15\u7528\u4E0D\u5B8C\u6574");
    for (const flow of team.workflows) invariant(source.workflows?.some((entry) => entry.id === flow.templateWorkflowId), "\u9879\u76EE\u5DE5\u4F5C\u6D41\u6765\u6E90\u5F15\u7528\u4E0D\u5B8C\u6574");
  }
  rootName(bundle);
  return structuredClone(bundle);
}
function rootName(bundle) {
  const { scope, kind, root, data } = bundle;
  const entry = kind === "employee" ? (scope === "template" ? data.templates : data.employees).find((entry2) => entry2.id === root.id) : kind === "team" ? (scope === "template" ? data.teams : data.projectTeams).find((entry2) => entry2.id === root.id) : scope === "template" && root.teamId === void 0 ? data.workflowTemplates.find((entry2) => entry2.id === root.id) : (scope === "template" ? data.teams : data.projectTeams).find((team) => team.id === root.teamId)?.workflows?.find((entry2) => entry2.id === root.id);
  invariant(entry, "\u5BFC\u5165\u6839\u5BF9\u8C61\u4E0D\u5B58\u5728\u6216\u5F52\u5C5E\u5F15\u7528\u65E0\u6548");
  return entry.name;
}

// src/domain/workflow-team.ts
function remapWorkflowTeam(workflow, templates, teams, fresh) {
  if (!workflow.team) return { roles: structuredClone(workflow.roles) };
  const members = new Map(workflow.team.members.map((member) => [member.memberId, fresh()]));
  return {
    team: {
      ...structuredClone(workflow.team),
      sourceTeamId: teams.get(workflow.team.sourceTeamId) ?? workflow.team.sourceTeamId,
      members: workflow.team.members.map((member) => ({ ...structuredClone(member), memberId: members.get(member.memberId), templateId: templates.get(member.templateId), ...member.reportsTo ? { reportsTo: members.get(member.reportsTo) } : {} }))
    },
    roles: workflow.roles.map((role) => ({ ...structuredClone(role), ...role.memberId ? { memberId: members.get(role.memberId) } : {} }))
  };
}

// src/domain/transfer-export.ts
var clone = (value) => structuredClone(value);
var timestamp2 = () => (/* @__PURE__ */ new Date()).toISOString();
function find(values, id, label) {
  const entry = values.find((value) => value.id === id);
  invariant(entry, `${label}\u4E0D\u5B58\u5728\uFF1A${id}`);
  return entry;
}
function portableModules(modules2) {
  const output = clone(modules2);
  output.knowledge.sources = output.knowledge.sources.filter((source) => {
    if (source.kind === "project-file") return false;
    if (source.kind !== "url") return true;
    try {
      const url = new URL(source.value);
      return !url.username && !url.password && ![...url.searchParams.keys()].some((key) => /token|secret|password|api[_-]?key|credential|signature/i.test(key));
    } catch {
      return false;
    }
  });
  return output;
}
function exportBundle(state2, selection, options2 = {}) {
  invariant(selection && ["template", "project"].includes(selection.scope) && ["employee", "team", "workflow"].includes(selection.kind), "\u5BFC\u51FA\u8303\u56F4\u6216\u7C7B\u578B\u65E0\u6548");
  textField(selection.id, "\u5BFC\u51FA\u5BF9\u8C61");
  const result = { format: "graph_horses", formatVersion: 1, scope: selection.scope, kind: selection.kind, root: { id: selection.id }, exportedAt: timestamp2(), data: { templates: [], teams: [], workflowTemplates: [], employees: [], projectTeams: [] } };
  const { data } = result;
  const templates = /* @__PURE__ */ new Map();
  const collectTemplate = (id, fallback) => {
    if (templates.has(id)) return;
    let source = state2.templates.find((template) => template.id === id);
    if (!source && fallback) source = { id, name: fallback.templateName, description: "", version: fallback.templateVersion, status: "draft", modules: fallback.modules, createdAt: fallback.createdAt, updatedAt: fallback.updatedAt };
    invariant(source, `\u4F9D\u8D56\u804C\u4E1A\u4EBA\u6A21\u677F\u4E0D\u5B58\u5728\uFF1A${id}\uFF0C\u8BF7\u5148\u4FEE\u6B63\u534F\u4F5C\u914D\u7F6E`);
    const portable = { ...clone(source), modules: options2.portable === false ? clone(source.modules) : portableModules(source.modules) };
    templates.set(id, portable);
    for (const dependency of portable.modules.collaboration.allowedTemplateIds) collectTemplate(dependency);
  };
  const collectTeam = (source) => {
    const team = clone(source);
    for (const member of team.members) collectTemplate(member.templateId);
    for (const flow of team.workflows ?? []) if (flow.sourceTemplateId) {
      const global = state2.workflowTemplates?.find((workflow) => workflow.id === flow.sourceTemplateId);
      if (global && global.version === flow.sourceTemplateVersion) {
        if (!data.workflowTemplates.some((entry) => entry.id === global.id)) collectWorkflow(global);
      } else {
        delete flow.sourceTemplateId;
        delete flow.sourceTemplateVersion;
      }
    }
    data.teams.push(team);
  };
  const collectWorkflow = (workflow) => {
    for (const member of workflow.team?.members ?? []) collectTemplate(member.templateId);
    data.workflowTemplates.push(clone(workflow));
  };
  if (selection.scope === "template") {
    invariant(selection.projectId === void 0, "\u901A\u7528\u6A21\u677F\u5BFC\u51FA\u4E0D\u80FD\u6307\u5B9A\u9879\u76EE");
    if (selection.kind === "employee") collectTemplate(selection.id);
    else if (selection.kind === "team") collectTeam(find(state2.teams, selection.id, "\u56E2\u961F"));
    else if (selection.teamId !== void 0) {
      const team = clone(find(state2.teams, selection.teamId, "\u56E2\u961F"));
      team.workflows = [find(team.workflows ?? [], selection.id, "\u5DE5\u4F5C\u6D41")];
      result.root.teamId = team.id;
      collectTeam(team);
    } else collectWorkflow(find(state2.workflowTemplates ?? [], selection.id, "\u5DE5\u4F5C\u6D41\u6A21\u677F"));
  } else {
    textField(selection.projectId, "\u5BFC\u51FA\u9879\u76EE");
    find(state2.projects, selection.projectId, "\u9879\u76EE");
    const employees = /* @__PURE__ */ new Map();
    const collectEmployee = (id) => {
      if (employees.has(id)) return;
      const source = find(state2.employees, id, "\u9879\u76EE\u804C\u4E1A\u4EBA");
      invariant(source.projectId === selection.projectId, "\u4E0D\u80FD\u5BFC\u51FA\u5176\u4ED6\u9879\u76EE\u5458\u5DE5");
      const { projectId: _project, status: _status, teamInstanceId: _team, importReview: _review, legacyTeamKnowledgeEnabled: _legacyKnowledge, ...base } = source;
      const entry = { ...clone(base), modules: portableModules(source.modules) };
      employees.set(id, entry);
      collectTemplate(source.templateId, source);
      for (const dependency of entry.modules.collaboration.allowedTemplateIds) collectTemplate(dependency);
      if (source.managerId) collectEmployee(source.managerId);
    };
    if (selection.kind === "employee") collectEmployee(selection.id);
    else {
      const source = selection.kind === "team" ? find(state2.projectTeams ?? [], selection.id, "\u9879\u76EE\u56E2\u961F") : (state2.projectTeams ?? []).find((team2) => team2.id === selection.teamId && team2.workflows.some((flow) => flow.id === selection.id));
      invariant(source && source.projectId === selection.projectId, "\u9879\u76EE\u56E2\u961F\u6216\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\u4E8E\u6240\u9009\u9879\u76EE");
      const { projectId: _project, status: _status, cancelledAt: _cancelled, resumeEmployeeIds: _resume, ...base } = source;
      const team = clone(base);
      if (selection.kind === "workflow") {
        team.workflows = [find(team.workflows, selection.id, "\u9879\u76EE\u5DE5\u4F5C\u6D41")];
        result.root.teamId = team.id;
      }
      for (const member of team.members) {
        collectEmployee(member.employeeId);
        employees.get(member.employeeId).teamInstanceId = team.id;
      }
      for (const flow of team.workflows) flow.templateWorkflowId = `portable-source-${flow.id}`;
      const original2 = state2.teams.find((entry) => entry.id === team.teamTemplateId);
      const byEmployee = new Map(team.members.map((member) => [member.employeeId, member.memberId]));
      const blueprint = {
        id: team.teamTemplateId,
        name: team.name,
        description: original2?.description ?? "",
        version: team.teamTemplateVersion,
        knowledgeEnabled: team.knowledgeEnabled ?? true,
        members: team.members.map((member) => {
          const employee = employees.get(member.employeeId);
          const parent = employee.managerId ? byEmployee.get(employee.managerId) : void 0;
          return { memberId: member.memberId, templateId: employee.templateId, name: employee.name, ...parent ? { reportsTo: parent } : {} };
        }),
        workflows: team.workflows.map((flow) => ({ id: flow.templateWorkflowId, name: flow.name, ...flow.maxAttempts !== void 0 ? { maxAttempts: flow.maxAttempts } : {}, steps: flow.steps.map(({ employeeId, ...step }) => ({ ...clone(step), memberId: byEmployee.get(employeeId) })) })),
        createdAt: team.createdAt,
        updatedAt: team.updatedAt
      };
      data.teams.push(blueprint);
      data.projectTeams.push(team);
    }
    data.employees.push(...employees.values());
  }
  data.templates.push(...templates.values());
  const localRoot = selection.projectId ? state2.projects.find((project) => project.id === selection.projectId)?.rootPath : void 0;
  let encoded = JSON.stringify(result);
  if (localRoot && localRoot !== "/") encoded = encoded.split(JSON.stringify(localRoot).slice(1, -1)).join("[project-root]");
  return parseTransfer(encoded);
}

// src/domain/transfer.ts
var clone2 = (value) => structuredClone(value);
var timestamp3 = () => (/* @__PURE__ */ new Date()).toISOString();
function find2(values, id, label) {
  const entry = values.find((value) => value.id === id);
  invariant(entry, `${label}\u4E0D\u5B58\u5728\uFF1A${id}`);
  return entry;
}
var commonWarnings = [
  "\u53EA\u4F20\u8F93\u914D\u7F6E\u58F0\u660E\uFF1B\u4E0D\u5305\u542B\u6280\u80FD\u6216\u5DE5\u5177\u5B89\u88C5\u5305\u3001\u51ED\u636E\u3001\u8FD0\u884C\u4F1A\u8BDD\u3001\u9879\u76EE\u8BB0\u5FC6\u6216\u4EA4\u4ED8\u6210\u679C\u3002\u77E5\u8BC6\u4E2D\u7684\u9879\u76EE\u6587\u4EF6\u5F15\u7528\u4E0D\u968F\u5BFC\u51FA\u4FDD\u7559\u3002",
  "\u5BFC\u5165\u521B\u5EFA\u5168\u65B0\u5BF9\u8C61\u5E76\u91CD\u5EFA\u5F15\u7528\uFF0C\u4E0D\u8986\u76D6\u5DF2\u6709\u914D\u7F6E\uFF1B\u6A21\u578B\u3001\u6280\u80FD\u548C\u5DE5\u5177\u9700\u5728\u672C\u673A\u53EF\u7528\uFF0C\u5BFC\u5165\u524D\u8BF7\u6838\u5BF9\u81EA\u7531\u6587\u672C\u3002",
  "\u65E0\u6CD5\u53D6\u5F97\u5BF9\u5E94\u7248\u672C\u7684\u6D41\u7A0B\u6765\u6E90\u65F6\u53EA\u4FDD\u7559\u51BB\u7ED3\u5B9A\u4E49\uFF0C\u79FB\u9664\u5BFC\u51FA\u526F\u672C\u7684\u6765\u6E90\u5173\u8054\uFF1B\u4E0D\u4F1A\u4EE5\u6700\u65B0\u7248\u66FF\u6362\u65E2\u6709\u6B65\u9AA4\u3002"
];
function previewImport(state2, document, target) {
  const bundle = parseTransfer(document);
  invariant(target && target.scope === bundle.scope, "\u5BFC\u5165\u8303\u56F4\u5FC5\u987B\u4E0E\u6587\u6863\u76F8\u540C\uFF1B\u8BF7\u5148\u5BFC\u5165\u6A21\u677F\u5E93\uFF0C\u518D\u5F15\u5165\u9879\u76EE");
  if (target.scope === "project") {
    textField(target.projectId, "\u8BF7\u660E\u786E\u9009\u62E9\u5BFC\u5165\u7684\u672C\u673A\u9879\u76EE");
    find2(state2.projects, target.projectId, "\u76EE\u6807\u9879\u76EE");
  } else invariant(target.projectId === void 0, "\u901A\u7528\u6A21\u677F\u5BFC\u5165\u4E0D\u80FD\u6307\u5B9A\u9879\u76EE");
  return { scope: bundle.scope, kind: bundle.kind, name: rootName(bundle), counts: {
    templates: bundle.data.templates.length,
    teams: bundle.data.teams.length,
    workflowTemplates: bundle.data.workflowTemplates.length,
    employees: bundle.data.employees.length,
    projectTeams: bundle.data.projectTeams.length
  }, warnings: [...commonWarnings, ...target.scope === "project" ? ["\u6240\u6709\u5BFC\u5165\u9879\u76EE\u5458\u5DE5\u521D\u59CB\u6682\u505C\uFF1B\u5DE5\u5177\u6388\u6743\u3001\u5199\u5165\u8DEF\u5F84\u3001Shell\u3001\u7F51\u7EDC\u4E0E\u59D4\u6D3E\u6743\u9650\u5747\u5173\u95ED\uFF0C\u539F\u6743\u9650\u8BF7\u6C42\u4FDD\u7559\u5728 importReview \u4E2D\u4F9B\u4EBA\u5DE5\u590D\u6838\u3002\u5BFC\u5165\u4E0D\u4F1A\u81EA\u52A8\u6267\u884C\u4EFB\u52A1\u3002"] : ["\u6A21\u677F\u6743\u9650\u4EC5\u4F5C\u4E3A\u58F0\u660E\u4FDD\u7559\uFF1B\u5BFC\u5165\u4E0D\u4F1A\u521B\u5EFA\u6210\u5458\u4F1A\u8BDD\u6216\u81EA\u52A8\u6267\u884C\u4EFB\u52A1\u3002"]] };
}
function existingImportResult(state2, document, options2) {
  const bundle = parseTransfer(document);
  previewImport(state2, bundle, options2);
  textField(options2.requestId, "\u5BFC\u5165\u8BF7\u6C42\u6807\u8BC6");
  invariant(options2.requestId.length <= 200, "\u5BFC\u5165\u8BF7\u6C42\u6807\u8BC6\u8FC7\u957F");
  const fingerprint = createHash("sha256").update(JSON.stringify({ document: bundle, scope: options2.scope, projectId: options2.projectId })).digest("hex");
  const receipt = state2.importReceipts?.find((entry) => entry.requestId === options2.requestId);
  if (!receipt) return void 0;
  if (receipt.fingerprint !== fingerprint) throw new WorkforceError("CONFLICT", "\u6B64\u5BFC\u5165\u8BF7\u6C42\u5DF2\u7ECF\u7528\u4E8E\u53E6\u4E00\u6587\u6863\u6216\u76EE\u6807\u9879\u76EE");
  return clone2(receipt.result);
}
function importBundle(state2, document, options2) {
  const bundle = parseTransfer(document);
  const preview = previewImport(state2, bundle, options2);
  textField(options2.requestId, "\u5BFC\u5165\u8BF7\u6C42\u6807\u8BC6");
  invariant(options2.requestId.length <= 200, "\u5BFC\u5165\u8BF7\u6C42\u6807\u8BC6\u8FC7\u957F");
  const fingerprint = createHash("sha256").update(JSON.stringify({ document: bundle, scope: options2.scope, projectId: options2.projectId })).digest("hex");
  const receipt = state2.importReceipts?.find((entry) => entry.requestId === options2.requestId);
  if (receipt) {
    if (receipt.fingerprint !== fingerprint) throw new WorkforceError("CONFLICT", "\u6B64\u5BFC\u5165\u8BF7\u6C42\u5DF2\u7ECF\u7528\u4E8E\u53E6\u4E00\u6587\u6863\u6216\u76EE\u6807\u9879\u76EE");
    return clone2(receipt.result);
  }
  const date2 = timestamp3();
  const map = (values) => new Map(values.map((value) => [value.id, randomUUID2()]));
  const templates = map(bundle.data.templates), teams = map(bundle.data.teams), workflows2 = map(bundle.data.workflowTemplates), employees = map(bundle.data.employees), projectTeams = map(bundle.data.projectTeams);
  const memberIds = new Map(bundle.data.teams.map((team) => [team.id, new Map(team.members.map((member) => [member.memberId, randomUUID2()]))]));
  const teamWorkflowIds = new Map(bundle.data.teams.map((team) => [team.id, map(team.workflows ?? [])]));
  const projectWorkflowIds = new Map(bundle.data.projectTeams.map((team) => [team.id, map(team.workflows)]));
  const remapModules = (modules2) => {
    const output = clone2(modules2);
    output.collaboration.allowedTemplateIds = output.collaboration.allowedTemplateIds.map((id) => templates.get(id));
    output.knowledge.sources = output.knowledge.sources.map((source) => ({ ...source, id: randomUUID2() }));
    return output;
  };
  for (const source of bundle.data.templates) state2.templates.push({ ...clone2(source), id: templates.get(source.id), modules: remapModules(source.modules), version: 1, createdAt: date2, updatedAt: date2 });
  for (const source of bundle.data.workflowTemplates) {
    const roles = map(source.roles);
    const adopted = remapWorkflowTeam(source, templates, teams, randomUUID2);
    (state2.workflowTemplates ??= []).push({ ...clone2(source), ...adopted, id: workflows2.get(source.id), version: 1, roles: adopted.roles.map((role) => ({ ...role, id: roles.get(role.id) })), steps: remapWorkflowStepIds(source.steps.map((step) => ({ ...step, roleId: roles.get(step.roleId) })), randomUUID2), createdAt: date2, updatedAt: date2 });
  }
  for (const source of bundle.data.teams) state2.teams.push({
    ...clone2(source),
    id: teams.get(source.id),
    version: 1,
    createdAt: date2,
    updatedAt: date2,
    members: source.members.map((member) => ({ ...clone2(member), memberId: memberIds.get(source.id).get(member.memberId), templateId: templates.get(member.templateId), ...member.reportsTo ? { reportsTo: memberIds.get(source.id).get(member.reportsTo) } : {} })),
    workflows: (source.workflows ?? []).map((flow) => ({ ...clone2(flow), id: teamWorkflowIds.get(source.id).get(flow.id), ...flow.sourceTemplateId ? { sourceTemplateId: workflows2.get(flow.sourceTemplateId), sourceTemplateVersion: 1 } : {}, steps: remapWorkflowStepIds(flow.steps.map((step) => ({ ...step, memberId: memberIds.get(source.id).get(step.memberId) })), randomUUID2) }))
  });
  for (const source of bundle.data.employees) {
    const modules2 = remapModules(source.modules);
    const requestedPermissions = clone2(modules2.permissions);
    modules2.permissions = { allowedTools: [], readPaths: [], writePaths: [], allowShell: false, allowNetwork: false };
    modules2.collaboration.canDelegate = false;
    state2.employees.push({
      ...clone2(source),
      id: employees.get(source.id),
      projectId: options2.projectId,
      templateId: templates.get(source.templateId),
      templateVersion: 1,
      version: 1,
      modules: modules2,
      status: "paused",
      ...source.managerId ? { managerId: employees.get(source.managerId) } : {},
      ...source.teamInstanceId ? { teamInstanceId: projectTeams.get(source.teamInstanceId) } : {},
      importReview: { requestedPermissions, importedAt: date2 },
      createdAt: date2,
      updatedAt: date2
    });
  }
  for (const source of bundle.data.projectTeams) (state2.projectTeams ??= []).push({
    ...clone2(source),
    id: projectTeams.get(source.id),
    projectId: options2.projectId,
    teamTemplateId: teams.get(source.teamTemplateId),
    teamTemplateVersion: 1,
    status: "active",
    version: 1,
    createdAt: date2,
    updatedAt: date2,
    members: source.members.map((member) => ({ memberId: memberIds.get(source.teamTemplateId).get(member.memberId), employeeId: employees.get(member.employeeId) })),
    workflows: source.workflows.map((flow) => ({ ...clone2(flow), id: projectWorkflowIds.get(source.id).get(flow.id), templateWorkflowId: teamWorkflowIds.get(source.teamTemplateId).get(flow.templateWorkflowId), version: 1, steps: remapWorkflowStepIds(flow.steps.map((step) => ({ ...step, employeeId: employees.get(step.employeeId) })), randomUUID2) }))
  });
  const rootId = bundle.kind === "employee" ? (bundle.scope === "template" ? templates : employees).get(bundle.root.id) : bundle.kind === "team" ? (bundle.scope === "template" ? teams : projectTeams).get(bundle.root.id) : bundle.scope === "template" && !bundle.root.teamId ? workflows2.get(bundle.root.id) : (bundle.scope === "template" ? teamWorkflowIds : projectWorkflowIds).get(bundle.root.teamId).get(bundle.root.id);
  const result = { scope: bundle.scope, kind: bundle.kind, rootId, templateIds: [...templates.values()], teamIds: [...teams.values()], workflowTemplateIds: [...workflows2.values()], employeeIds: [...employees.values()], projectTeamIds: [...projectTeams.values()], warnings: preview.warnings };
  (state2.importReceipts ??= []).push({ requestId: options2.requestId, fingerprint, result: clone2(result), createdAt: date2 });
  return result;
}

// src/domain/settings-transfer.ts
var clone3 = (value) => structuredClone(value);
var collection = (kind) => kind === "employee" ? "templates" : kind === "team" ? "teams" : "workflowTemplates";
var emptyState = (bundle) => ({ schemaVersion: 1, revision: 0, templates: clone3(bundle.data.templates), teams: clone3(bundle.data.teams), workflowTemplates: clone3(bundle.data.workflowTemplates), employees: [], projectTeams: [], projects: [], memories: [], runs: [] });
var validateKind = (kind) => invariant(["employee", "team", "workflow"].includes(kind), "\u8BBE\u7F6E\u5BFC\u5165\u7C7B\u578B\u65E0\u6548");
function settingsDocument(document, kind) {
  validateKind(kind);
  const bundle = parseTransfer(document);
  invariant(bundle.scope === "template" && bundle.kind === kind && bundle.root.teamId === void 0, "\u8BF7\u5BFC\u5165\u76F8\u540C\u7C7B\u578B\u7684\u72EC\u7ACB\u901A\u7528\u6A21\u677F\u914D\u7F6E");
  return bundle;
}
function replace(values, entry) {
  const index = values.findIndex((value) => value.id === entry.id);
  if (index < 0) values.push(clone3(entry));
  else values[index] = clone3(entry);
}
var canonical = (value) => JSON.stringify(value, (_key, entry) => entry && typeof entry === "object" && !Array.isArray(entry) ? Object.fromEntries(Object.entries(entry).sort(([a], [b]) => a.localeCompare(b))) : entry);
var dependencyConfiguration = ({ createdAt: _createdAt, updatedAt: _updatedAt, ...configuration }) => canonical(configuration);
function applySettingsBundle(state2, document, options2 = {}) {
  const checked = parseTransfer(document);
  const bundle = settingsDocument(checked, checked.kind);
  const minimal = exportBundle(emptyState(bundle), { scope: "template", kind: bundle.kind, id: bundle.root.id }, { portable: false });
  for (const key2 of ["templates", "teams", "workflowTemplates"]) invariant(minimal.data[key2].length === bundle.data[key2].length, "\u8BBE\u7F6E\u6587\u6863\u5305\u542B\u4E0D\u5C5E\u4E8E\u5F53\u524D\u5BF9\u8C61\u7684\u989D\u5916\u914D\u7F6E");
  const key = collection(bundle.kind);
  const values = state2[key] ??= [];
  const current2 = values.find((value) => value.id === bundle.root.id);
  if (current2) {
    if (options2.expectedVersion === void 0 || options2.expectedVersion !== current2.version) throw new WorkforceError("CONFLICT", "\u5F53\u524D\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u5BFC\u5165\u6216\u7F16\u8F91");
  } else if (options2.expectedVersion !== void 0) throw new WorkforceError("NOT_FOUND", "\u5F53\u524D\u914D\u7F6E\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664");
  const allCurrent = new Map([...state2.templates, ...state2.teams, ...state2.workflowTemplates ?? [], ...state2.employees, ...state2.projectTeams ?? []].map((value) => [value.id, value]));
  if (!current2) invariant(!allCurrent.has(bundle.root.id), "\u5F53\u524D\u5BF9\u8C61 ID \u4E0E\u5176\u4ED6\u914D\u7F6E\u51B2\u7A81");
  const date2 = (/* @__PURE__ */ new Date()).toISOString();
  let result;
  for (const dataKey of ["templates", "teams", "workflowTemplates"]) {
    const targets = state2[dataKey] ??= [];
    for (const source of bundle.data[dataKey]) {
      if (dataKey === key && source.id === bundle.root.id) {
        result = { ...clone3(source), id: bundle.root.id, version: (current2?.version ?? 0) + 1, createdAt: current2?.createdAt ?? date2, updatedAt: date2 };
        replace(targets, result);
      } else {
        const existing = allCurrent.get(source.id);
        if (existing) {
          if (!targets.some((value) => value.id === source.id) || dependencyConfiguration(existing) !== dependencyConfiguration(source)) throw new WorkforceError("CONFLICT", "\u4F9D\u8D56\u914D\u7F6E\u5DF2\u53D8\u5316\u6216\u6807\u8BC6\u51B2\u7A81\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u4FDD\u5B58");
        } else {
          invariant(source.version === 1, "\u65B0\u589E\u4F9D\u8D56\u5FC5\u987B\u5148\u901A\u8FC7\u8BBE\u7F6E\u5BFC\u5165\u89C4\u8303\u5316");
          const dependency = { ...clone3(source), version: 1, createdAt: date2, updatedAt: date2 };
          targets.push(dependency);
          allCurrent.set(source.id, dependency);
        }
      }
    }
  }
  invariant(result, "\u8BBE\u7F6E\u6839\u5BF9\u8C61\u4E0D\u5B58\u5728");
  return result;
}

// src/domain/project-team.ts
import { randomUUID as randomUUID3 } from "node:crypto";

// src/workflow/cancel.ts
function cancelWorkflow(state2, flow, at, message = "\u5DE5\u4F5C\u6D41\u5DF2\u53D6\u6D88") {
  if (["succeeded", "cancelled"].includes(flow.status)) return;
  flow.status = "cancelled";
  flow.finishedAt = at;
  flow.updatedAt = at;
  flow.version++;
  for (const step of flow.steps) if (step.status !== "accepted") {
    step.status = "cancelled";
    const task = state2.runs.find((task2) => task2.id === step.attempts.at(-1)?.runId);
    if (task && ["queued", "awaiting-review"].includes(task.status)) {
      task.status = "cancelled";
      task.version++;
      task.updatedAt = at;
      task.finishedAt = at;
    }
  }
  flow.events.push({ at, kind: "cancelled", message });
  flow.events = flow.events.slice(-300);
}

// src/domain/project-team.ts
function installProjectTeam(state2, input, createEmployee) {
  textField(input.projectId, "\u9879\u76EE ID");
  textField(input.teamId, "\u56E2\u961F ID");
  invariant(state2.projects.some((project) => project.id === input.projectId), "\u9879\u76EE\u4E0D\u5B58\u5728");
  const installed = state2.projectTeams?.find((team2) => team2.projectId === input.projectId && team2.teamTemplateId === input.teamId);
  if (installed?.status === "cancelled") {
    if (input.restoreVersion !== installed.version) throw new WorkforceError("CONFLICT", "\u6B64\u56E2\u961F\u5DF2\u53D6\u6D88\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u56E2\u961F\u4EE5\u6062\u590D\u914D\u7F6E");
    invariant(!state2.runs.some((run) => installed.members.some((member) => member.employeeId === run.employeeId) && ["queued", "running", "blocked"].includes(run.status)), "\u56E2\u961F\u4EFB\u52A1\u6B63\u5728\u505C\u6B62\uFF0C\u8BF7\u7A0D\u540E\u6062\u590D");
    const date3 = (/* @__PURE__ */ new Date()).toISOString();
    for (const member of installed.members) {
      const employee = state2.employees.find((employee2) => employee2.id === member.employeeId);
      employee.status = installed.resumeEmployeeIds?.includes(employee.id) ? "active" : "paused";
      employee.version++;
      employee.updatedAt = date3;
    }
    installed.status = "active";
    installed.version = (installed.version ?? 1) + 1;
    installed.updatedAt = date3;
    delete installed.cancelledAt;
    delete installed.resumeEmployeeIds;
    return installed;
  }
  if (installed) return installed;
  invariant(input.restoreVersion === void 0, "\u9879\u76EE\u56E2\u961F\u5DF2\u4E0D\u5B58\u5728\uFF0C\u65E0\u6CD5\u6062\u590D\u65E7\u914D\u7F6E");
  const template = state2.teams.find((team2) => team2.id === input.teamId);
  invariant(template, "\u56E2\u961F\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
  if (template.version !== input.teamVersion) throw new WorkforceError("CONFLICT", "\u56E2\u961F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
  invariant(template.members.length > 0 && template.members.length <= 50, "\u56E2\u961F\u9700\u8981\u5305\u542B 1\u201350 \u4F4D\u5458\u5DE5");
  invariant(input.templateVersions && typeof input.templateVersions === "object" && !Array.isArray(input.templateVersions), "\u5458\u5DE5\u6A21\u677F\u7248\u672C\u65E0\u6548");
  for (const member of template.members) {
    const employeeTemplate = state2.templates.find((employee) => employee.id === member.templateId);
    invariant(employeeTemplate && employeeTemplate.status !== "archived", "\u56E2\u961F\u542B\u6709\u5DF2\u5F52\u6863\u6216\u4E0D\u5B58\u5728\u7684\u5458\u5DE5\uFF0C\u8BF7\u5148\u8C03\u6574\u56E2\u961F");
    if (employeeTemplate.version !== input.templateVersions[member.templateId]) throw new WorkforceError("CONFLICT", `\u201C${employeeTemplate.name}\u201D\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9\u56E2\u961F`);
  }
  const date2 = (/* @__PURE__ */ new Date()).toISOString();
  const team = {
    id: randomUUID3(),
    projectId: input.projectId,
    teamTemplateId: template.id,
    teamTemplateVersion: template.version,
    name: template.name,
    knowledgeEnabled: template.knowledgeEnabled ?? true,
    status: "active",
    version: 1,
    members: [],
    workflows: [],
    createdAt: date2,
    updatedAt: date2
  };
  const assignedIds = new Set(state2.projectTeams?.flatMap((team2) => team2.members.map((member) => member.employeeId)) ?? []);
  const members = /* @__PURE__ */ new Map();
  for (const member of template.members) {
    const candidates = state2.employees.filter((employee2) => employee2.projectId === input.projectId && employee2.templateId === member.templateId && !assignedIds.has(employee2.id));
    const uniqueRole = template.members.filter((other) => other.templateId === member.templateId).length === 1;
    const existing = uniqueRole && candidates.length === 1 ? candidates[0] : void 0;
    if (existing && state2.runs.some((run) => run.employeeId === existing.id && ["queued", "running", "blocked"].includes(run.status))) {
      throw new WorkforceError("CONFLICT", `\u201C${existing.name}\u201D\u6B63\u5728\u6267\u884C\u4EFB\u52A1\uFF0C\u8BF7\u5B8C\u6210\u540E\u518D\u914D\u7F6E\u56E2\u961F`);
    }
    const employee = existing ?? createEmployee({ projectId: input.projectId, templateId: member.templateId, ...member.name ? { name: member.name } : {} }, team.id);
    if (existing) {
      employee.teamInstanceId = team.id;
      employee.version++;
      employee.updatedAt = date2;
    }
    assignedIds.add(employee.id);
    delete employee.legacyTeamKnowledgeEnabled;
    members.set(member.memberId, employee);
    team.members.push({ memberId: member.memberId, employeeId: employee.id });
  }
  for (const member of template.members) {
    const employee = members.get(member.memberId);
    if (member.reportsTo) employee.managerId = members.get(member.reportsTo).id;
    else delete employee.managerId;
  }
  team.workflows = (template.workflows ?? []).map((workflow) => ({
    id: randomUUID3(),
    templateWorkflowId: workflow.id,
    ...workflow.sourceTemplateVersion !== void 0 ? { templateWorkflowVersion: workflow.sourceTemplateVersion } : {},
    name: workflow.name,
    version: 1,
    maxAttempts: workflow.maxAttempts ?? 3,
    steps: workflow.steps.map(({ memberId, ...step }) => ({ ...step, employeeId: members.get(memberId).id }))
  }));
  (state2.projectTeams ??= []).push(team);
  return team;
}
function cancelProjectTeams(state2, input) {
  textField(input.projectId, "\u9879\u76EE ID");
  invariant(Array.isArray(input.teams) && input.teams.length > 0, "\u8BF7\u9009\u62E9\u9700\u8981\u53D6\u6D88\u7684\u9879\u76EE\u56E2\u961F");
  const ids = /* @__PURE__ */ new Set();
  const teams = input.teams.map((reference) => {
    invariant(reference && typeof reference === "object", "\u9879\u76EE\u56E2\u961F\u5F15\u7528\u65E0\u6548");
    textField(reference.id, "\u9879\u76EE\u56E2\u961F ID");
    invariant(!ids.has(reference.id), "\u9879\u76EE\u56E2\u961F\u91CD\u590D");
    ids.add(reference.id);
    const team = state2.projectTeams?.find((team2) => team2.id === reference.id && team2.projectId === input.projectId);
    invariant(team, "\u56E2\u961F\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
    const current2 = team.version ?? 1;
    if (!Number.isSafeInteger(reference.version) || reference.version !== current2 && !(team.status === "cancelled" && reference.version === current2 - 1)) throw new WorkforceError("CONFLICT", "\u9879\u76EE\u56E2\u961F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u83DC\u5355");
    return team;
  });
  const employees = new Set(teams.flatMap((team) => team.members.map((member) => member.employeeId)));
  const runIds = state2.runs.filter((run) => employees.has(run.employeeId) && ["queued", "running", "blocked", "awaiting-review"].includes(run.status)).map((run) => run.id);
  const at = (/* @__PURE__ */ new Date()).toISOString();
  for (const team of teams) if (team.status !== "cancelled") {
    team.resumeEmployeeIds = state2.employees.filter((employee) => employees.has(employee.id) && team.members.some((member) => member.employeeId === employee.id) && employee.status === "active").map((employee) => employee.id);
    team.status = "cancelled";
    team.version = (team.version ?? 1) + 1;
    team.cancelledAt = at;
    team.updatedAt = at;
    for (const member of team.members) {
      const employee = state2.employees.find((employee2) => employee2.id === member.employeeId);
      employee.status = "paused";
      employee.version++;
      employee.updatedAt = at;
    }
    for (const flow of state2.workflowRuns ?? []) if (flow.projectTeamId === team.id) cancelWorkflow(state2, flow, at, "\u9879\u76EE\u56E2\u961F\u5DF2\u53D6\u6D88\uFF0C\u5DE5\u4F5C\u6D41\u5DF2\u505C\u6B62");
  }
  for (const task of state2.runs) if (runIds.includes(task.id) && ["queued", "awaiting-review"].includes(task.status)) {
    task.status = "cancelled";
    task.version++;
    task.updatedAt = at;
    task.finishedAt = at;
  }
  return { runIds };
}

// src/domain/store.ts
var clone4 = (value) => structuredClone(value);
var now = () => (/* @__PURE__ */ new Date()).toISOString();
function errorCode(error) {
  return error && typeof error === "object" && "code" in error ? String(error.code) : void 0;
}
function required(entries, id, label) {
  const result = entries.find((e) => e.id === id);
  if (!result) throw new WorkforceError("NOT_FOUND", `${label}\u4E0D\u5B58\u5728\uFF1A${id}`);
  return result;
}
function checkVersion(value, options2) {
  if (options2.expectedVersion !== void 0 && options2.expectedVersion !== value.version) throw new WorkforceError("CONFLICT", "\u8BE5\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u7F16\u8F91");
}
async function loadState(path) {
  const data = JSON.parse(await readFile(path, "utf8"));
  validateState(data);
  return data;
}
async function atomicWrite(path, data) {
  const temporary = `${path}.${randomUUID4()}.tmp`;
  try {
    const file2 = await open(temporary, "wx", 384);
    try {
      await file2.writeFile(`${JSON.stringify(data, null, 2)}
`, "utf8");
      await file2.sync();
    } finally {
      await file2.close();
    }
    await rename(temporary, path);
  } finally {
    await unlink(temporary).catch((error) => {
      if (errorCode(error) !== "ENOENT") throw error;
    });
  }
}
async function withLock(path, operation) {
  const lockPath = `${path}.lock`;
  let lock;
  try {
    lock = await open(lockPath, "wx", 384);
  } catch (error) {
    if (errorCode(error) === "EEXIST") throw new WorkforceError("STORE_BUSY", "\u6570\u5B57\u5458\u5DE5\u5B58\u50A8\u6B63\u7531\u53E6\u4E00\u5B9E\u4F8B\u5199\u5165\uFF1B\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002\u82E5\u8FDB\u7A0B\u610F\u5916\u9000\u51FA\uFF0C\u8BF7\u786E\u8BA4\u6CA1\u6709\u5176\u4ED6\u5199\u5165\u8FDB\u7A0B\u540E\u6E05\u7406 .lock \u6587\u4EF6\u3002");
    throw error;
  }
  try {
    await lock.writeFile(JSON.stringify({ pid: process.pid, createdAt: now() }));
    return await operation();
  } finally {
    await lock.close();
    await unlink(lockPath);
  }
}
var WorkforceStore = class _WorkforceStore {
  constructor(filePath, state2) {
    this.filePath = filePath;
    this.state = state2;
  }
  filePath;
  state;
  pending = Promise.resolve();
  listeners = /* @__PURE__ */ new Set();
  static async open(filePath) {
    textField(filePath, "\u5B58\u50A8\u8DEF\u5F84");
    const path = resolve(filePath);
    await mkdir(dirname(path), { recursive: true });
    let state2;
    try {
      state2 = await loadState(path);
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
      state2 = await withLock(path, async () => {
        try {
          return await loadState(path);
        } catch (second) {
          if (errorCode(second) !== "ENOENT") throw second;
        }
        const seed = createSeedState();
        validateState(seed);
        await atomicWrite(path, seed);
        return seed;
      });
    }
    const store = new _WorkforceStore(path, state2);
    if (conversationWorkflowLibraryNeedsSync(state2)) await store.transaction(() => void 0);
    return store;
  }
  snapshot() {
    return clone4(this.state);
  }
  serialized;
  /** A profile owns at most one small, immutable JSON response. Never share mutable snapshots. */
  snapshotJson() {
    if (this.serialized !== void 0) return this.serialized;
    const json = JSON.stringify(this.state);
    if (Buffer.byteLength(json) <= 2 * 1024 * 1024) this.serialized = json;
    return json;
  }
  clearSnapshotJson() {
    this.serialized = void 0;
  }
  replaceState(state2) {
    this.clearSnapshotJson();
    this.state = state2;
  }
  get revision() {
    return this.state.revision;
  }
  listHandoffSessions() {
    return handoffSessionIds(this.state.runs);
  }
  /** A completed standalone root can return to native conversation routing. */
  isDeliverySession(sessionId) {
    return this.state.runs.some((run) => run.sessionId === sessionId && (run.parentRunId || run.workflow || run.workTaskId || isLegacyStandaloneRun(run) && ["queued", "running", "blocked"].includes(run.status)));
  }
  /** Lookups must not copy every employee, memory and historical run. */
  listMentions(projectId, standaloneOnly) {
    return mentionRoster(this.state, projectId, standaloneOnly);
  }
  listProjects() {
    return clone4(this.state.projects);
  }
  async reorderLibrary(input, options2 = {}) {
    input = clone4(input);
    invariant(Number.isSafeInteger(options2.expectedRevision) && options2.expectedRevision >= 0, "\u6392\u5E8F\u5FC5\u987B\u63D0\u4F9B\u5F53\u524D\u5DE5\u4F5C\u533A\u7248\u672C");
    return this.mutate(options2, (state2) => reorderLibrary(state2, input));
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  /** Trusted domain transactions share the same revision check and atomic disk commit. */
  transaction(operation, options2 = {}, replay) {
    return this.mutate(options2, operation, replay);
  }
  reload() {
    const job = this.pending.then(async () => {
      this.replaceState(await loadState(this.filePath));
      return this.snapshot();
    });
    this.pending = job.catch(() => void 0);
    return job;
  }
  mutate(options2, operation, replay) {
    const checkedOptions = clone4(options2);
    const job = this.pending.then(() => withLock(this.filePath, async () => {
      const disk = await loadState(this.filePath);
      const previous = replay?.(disk);
      if (previous !== void 0) {
        this.replaceState(disk);
        return clone4(previous);
      }
      if (checkedOptions.expectedRevision !== void 0 && checkedOptions.expectedRevision !== this.state.revision) throw new WorkforceError("CONFLICT", "\u5DE5\u4F5C\u533A\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
      if (disk.revision !== this.state.revision) throw new WorkforceError("CONFLICT", "\u5176\u4ED6\u5B9E\u4F8B\u5DF2\u5199\u5165\u914D\u7F6E\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u91CD\u8BD5");
      const next = clone4(this.state);
      const result = await operation(next);
      synchronizeConversationWorkflowLibrary(next, (input, teamId) => this.addEmployee(next, input, teamId));
      next.revision += 1;
      validateState(next);
      await atomicWrite(this.filePath, next);
      this.replaceState(next);
      for (const listener of this.listeners) {
        try {
          listener();
        } catch {
        }
      }
      return clone4(result);
    }));
    this.pending = job.catch(() => void 0);
    return job;
  }
  saveTemplate(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const old = input.id ? state2.templates.find((t) => t.id === input.id) : void 0;
      if (old) checkVersion(old, options2);
      const date2 = now();
      const entry = { id: old?.id ?? input.id ?? randomUUID4(), name: input.name, description: input.description ?? old?.description ?? "", status: input.status ?? old?.status ?? "draft", modules: input.modules, version: (old?.version ?? 0) + 1, createdAt: old?.createdAt ?? date2, updatedAt: date2 };
      if (old) state2.templates[state2.templates.indexOf(old)] = entry;
      else state2.templates.push(entry);
      return entry;
    });
  }
  /** Persist a role and its selected blueprint membership without partial saves. */
  saveEmployeeConfiguration(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      invariant(input && typeof input === "object", "\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      const { template, membership } = input;
      invariant(template && typeof template === "object", "\u5458\u5DE5\u5C97\u4F4D\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      if (membership !== void 0) invariant(membership && typeof membership === "object", "\u5458\u5DE5\u6240\u5C5E\u56E2\u961F\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      const old = template.id ? state2.templates.find((item) => item.id === template.id) : void 0;
      if (!old && options2.expectedVersion !== void 0) throw new WorkforceError("NOT_FOUND", "\u5458\u5DE5\u6A21\u677F\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
      if (old) checkVersion(old, options2);
      const { source, target } = membership ?? {};
      const findTeam = (reference) => {
        invariant(reference && typeof reference === "object", "\u5458\u5DE5\u6240\u5C5E\u56E2\u961F\u5F15\u7528\u5FC5\u987B\u4E3A\u5BF9\u8C61");
        textField(reference.teamId, "\u6240\u5C5E\u56E2\u961F");
        textField(reference.memberId, "\u56E2\u961F\u6210\u5458 ID");
        invariant(Number.isSafeInteger(reference.teamVersion) && reference.teamVersion > 0, "\u6240\u5C5E\u56E2\u961F\u7248\u672C\u65E0\u6548");
        const team = required(state2.teams, reference.teamId, "\u56E2\u961F");
        checkVersion(team, { expectedVersion: reference.teamVersion });
        return team;
      };
      const sourceTeam = source !== void 0 ? findTeam(source) : void 0;
      const targetTeam = target !== void 0 ? findTeam(target) : void 0;
      const sourceMember = sourceTeam?.members.find((member) => member.memberId === source.memberId);
      if (sourceTeam) {
        if (!sourceMember) throw new WorkforceError("NOT_FOUND", "\u56E2\u961F\u6210\u5458\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
        if (sourceMember.templateId !== old?.id) throw new WorkforceError("CONFLICT", "\u56E2\u961F\u6210\u5458\u7684\u5C97\u4F4D\u6A21\u677F\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
      }
      const sameTeam = sourceTeam !== void 0 && sourceTeam === targetTeam;
      if (sameTeam && source.memberId !== target.memberId) throw new WorkforceError("CONFLICT", "\u4E0D\u80FD\u6539\u53D8\u5F53\u524D\u56E2\u961F\u6210\u5458\u7684\u6807\u8BC6\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
      if (targetTeam && !sameTeam && targetTeam.members.some((member) => member.memberId === target.memberId)) throw new WorkforceError("CONFLICT", "\u76EE\u6807\u56E2\u4E2D\u5DF2\u5B58\u5728\u540C\u4E00\u6210\u5458\u6807\u8BC6\uFF0C\u8BF7\u91CD\u65B0\u6DFB\u52A0\u5458\u5DE5");
      const date2 = now();
      const entry = {
        id: old?.id ?? template.id ?? randomUUID4(),
        name: template.name,
        description: template.description ?? old?.description ?? "",
        status: template.status ?? old?.status ?? "draft",
        modules: template.modules,
        version: (old?.version ?? 0) + 1,
        createdAt: old?.createdAt ?? date2,
        updatedAt: date2
      };
      if (old) state2.templates[state2.templates.indexOf(old)] = entry;
      else state2.templates.push(entry);
      if (sameTeam) {
        if (target.reportsTo === void 0) delete sourceMember.reportsTo;
        else sourceMember.reportsTo = target.reportsTo;
      } else {
        if (sourceTeam && sourceMember) {
          sourceTeam.members = sourceTeam.members.filter((member) => member !== sourceMember);
          for (const member of sourceTeam.members) if (member.reportsTo === sourceMember.memberId) {
            if (sourceMember.reportsTo === void 0) delete member.reportsTo;
            else member.reportsTo = sourceMember.reportsTo;
          }
        }
        if (targetTeam) targetTeam.members.push({
          memberId: target.memberId,
          templateId: entry.id,
          ...sourceMember?.name !== void 0 ? { name: sourceMember.name } : {},
          ...target.reportsTo !== void 0 ? { reportsTo: target.reportsTo } : {}
        });
      }
      for (const team of /* @__PURE__ */ new Set([sourceTeam, targetTeam])) if (team) {
        team.version++;
        team.updatedAt = date2;
      }
      return entry;
    });
  }
  archiveTemplate(id, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const t = required(state2.templates, id, "\u6A21\u677F");
      checkVersion(t, options2);
      t.status = "archived";
      t.version++;
      t.updatedAt = now();
      return t;
    });
  }
  saveTeam(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const old = input.id ? state2.teams.find((t) => t.id === input.id) : void 0;
      if (!old && options2.expectedVersion !== void 0) throw new WorkforceError("NOT_FOUND", "\u56E2\u961F\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u9009\u62E9");
      if (old) checkVersion(old, options2);
      invariant(input.knowledgeEnabled === void 0 || typeof input.knowledgeEnabled === "boolean", "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173\u5FC5\u987B\u4E3A\u5E03\u5C14\u503C");
      const date2 = now();
      const entry = { id: old?.id ?? input.id ?? randomUUID4(), name: input.name, description: input.description ?? old?.description ?? "", knowledgeEnabled: input.knowledgeEnabled ?? old?.knowledgeEnabled ?? true, members: input.members, workflows: input.workflows ?? old?.workflows ?? [], version: (old?.version ?? 0) + 1, createdAt: old?.createdAt ?? date2, updatedAt: date2 };
      if (old) state2.teams[state2.teams.indexOf(old)] = entry;
      else state2.teams.push(entry);
      return entry;
    });
  }
  saveWorkflowTemplate(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const old = input.id ? state2.workflowTemplates?.find((workflow2) => workflow2.id === input.id) : void 0;
      if (!old && options2.expectedVersion !== void 0) throw new WorkforceError("NOT_FOUND", "\u5DE5\u4F5C\u6D41\u6A21\u677F\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
      if (old) checkVersion(old, options2);
      const date2 = now();
      const workflow = { id: old?.id ?? input.id ?? randomUUID4(), name: input.name, description: input.description ?? old?.description ?? "", roles: input.roles, steps: input.steps, version: (old?.version ?? 0) + 1, createdAt: old?.createdAt ?? date2, updatedAt: date2, ...input.team ? { team: input.team } : {}, ...input.maxAttempts !== void 0 ? { maxAttempts: input.maxAttempts } : {} };
      const templates = state2.workflowTemplates ??= [];
      if (old) templates[templates.indexOf(old)] = workflow;
      else templates.push(workflow);
      return workflow;
    });
  }
  deleteWorkflowTemplate(id, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const workflow = required(state2.workflowTemplates ?? [], id, "\u5DE5\u4F5C\u6D41\u6A21\u677F");
      checkVersion(workflow, options2);
      state2.workflowTemplates = state2.workflowTemplates.filter((entry) => entry.id !== id);
    });
  }
  bindTeamWorkflow(teamId, workflowTemplateId, bindings, options2 = {}) {
    bindings = clone4(bindings);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const team = required(state2.teams, teamId, "\u56E2\u961F");
      checkVersion(team, options2);
      const workflow = required(state2.workflowTemplates ?? [], workflowTemplateId, "\u5DE5\u4F5C\u6D41\u6A21\u677F");
      bindWorkflow(team, workflow, bindings);
      team.version++;
      team.updatedAt = now();
      return team;
    });
  }
  exportBundle(selection) {
    return exportBundle(this.state, clone4(selection));
  }
  saveSettingsBundle(document, options2 = {}) {
    document = clone4(document);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => applySettingsBundle(state2, document, options2));
  }
  previewImport(document, target) {
    return previewImport(this.state, document, clone4(target));
  }
  importBundle(document, input, options2 = {}) {
    document = clone4(document);
    input = clone4(input);
    return this.mutate(options2, (state2) => importBundle(state2, document, input), (state2) => existingImportResult(state2, document, input));
  }
  deleteTeam(id, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const team = required(state2.teams, id, "\u56E2\u961F");
      checkVersion(team, options2);
      state2.teams = state2.teams.filter((t) => t.id !== id);
    });
  }
  saveProject(input, options2 = {}) {
    input = clone4(input);
    return this.mutate(options2, async (state2) => {
      textField(input.rootPath, "\u9879\u76EE\u76EE\u5F55");
      invariant(isAbsolute(input.rootPath), "\u9879\u76EE\u76EE\u5F55\u5FC5\u987B\u4E3A\u7EDD\u5BF9\u8DEF\u5F84");
      const rootPath = await realpath(input.rootPath);
      invariant((await stat(rootPath)).isDirectory(), "\u9879\u76EE\u76EE\u5F55\u5FC5\u987B\u662F\u6587\u4EF6\u5939");
      const old = input.id ? state2.projects.find((p) => p.id === input.id) : state2.projects.find((p) => p.rootPath === rootPath);
      invariant(!state2.projects.some((p) => p.id !== old?.id && p.rootPath === rootPath), "\u8BE5\u76EE\u5F55\u5DF2\u7ED1\u5B9A\u53E6\u4E00\u4E2A\u9879\u76EE");
      const date2 = now();
      const entry = { id: old?.id ?? input.id ?? randomUUID4(), name: input.name, rootPath, createdAt: old?.createdAt ?? date2, updatedAt: date2 };
      if (old) state2.projects[state2.projects.indexOf(old)] = entry;
      else state2.projects.push(entry);
      return entry;
    });
  }
  addEmployee(state2, input, teamInstanceId) {
    required(state2.projects, input.projectId, "\u9879\u76EE");
    const t = required(state2.templates, input.templateId, "\u6A21\u677F");
    invariant(t.status !== "archived", "\u5F52\u6863\u6A21\u677F\u4E0D\u80FD\u6DFB\u52A0\u5230\u9879\u76EE");
    const date2 = now();
    const entry = { id: randomUUID4(), projectId: input.projectId, name: input.name ?? t.name, templateId: t.id, templateName: t.name, templateVersion: t.version, modules: clone4(t.modules), version: 1, status: t.status === "ready" ? "active" : "paused", createdAt: date2, updatedAt: date2, ...input.managerId ? { managerId: input.managerId } : {}, ...teamInstanceId ? { teamInstanceId } : {} };
    state2.employees.push(entry);
    return entry;
  }
  createEmployee(input, options2 = {}) {
    input = clone4(input);
    return this.mutate(options2, (state2) => this.addEmployee(state2, input));
  }
  /** Explicit standalone mention admission; listing templates never creates employees. */
  ensureStandaloneEmployee(input) {
    input = clone4(input);
    const existing = (state2) => {
      required(state2.projects, input.projectId, "\u9879\u76EE");
      const template = required(state2.templates, input.templateId, "\u6A21\u677F");
      invariant(template.status === "ready", "\u8BF7\u5148\u5B8C\u5584\u5E76\u542F\u7528\u81EA\u7531\u804C\u4E1A\u4EBA");
      const candidates = state2.employees.filter((employee2) => employee2.projectId === input.projectId && employee2.templateId === input.templateId && !employee2.teamInstanceId && !employee2.managerId);
      const employee = candidates.find((item) => item.status === "active") ?? candidates[0];
      invariant(!employee || employee.status === "active", "\u8BE5\u72EC\u7ACB\u5458\u5DE5\u5DF2\u6682\u505C\uFF0C\u8BF7\u5148\u542F\u7528");
      return employee;
    };
    return this.mutate({}, (state2) => existing(state2) ?? this.addEmployee(state2, input), existing);
  }
  /** Explicit binding and optional standalone admission share one atomic commit. */
  setConversationEmployee(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => ({ ...selectConversationEmployee(state2, input, options2, (draft) => this.addEmployee(state2, draft)), revision: state2.revision + 1 }));
  }
  clearConversationEmployee(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => ({ ...clearConversationEmployee(state2, input, options2), revision: state2.revision + 1 }));
  }
  admitTemporaryConversationEmployee(input) {
    input = clone4(input);
    return this.mutate(
      {},
      (state2) => ({ ...admitTemporaryConversationEmployee(state2, input, (draft) => this.addEmployee(state2, draft)), revision: state2.revision + 1 }),
      (state2) => admitTemporaryConversationEmployee(state2, input)
    );
  }
  /** Confirm the entire staffing draft once; no partial team or global template edit is persisted. */
  createProjectEmployees(input, options2 = {}) {
    input = clone4(input);
    return this.mutate(options2, (state2) => {
      invariant(input && typeof input === "object", "\u9879\u76EE\u5458\u5DE5\u914D\u7F6E\u5FC5\u987B\u4E3A\u5BF9\u8C61");
      textField(input.projectId, "\u9879\u76EE ID");
      required(state2.projects, input.projectId, "\u9879\u76EE");
      invariant(Array.isArray(input.employees) && input.employees.length > 0 && input.employees.length <= 50, "\u8BF7\u9009\u62E9 1\u201350 \u4F4D\u9879\u76EE\u5458\u5DE5");
      const fingerprint = createHash2("sha256").update(JSON.stringify({ projectId: input.projectId, employees: input.employees })).digest("hex");
      if (input.requestId !== void 0) {
        textField(input.requestId, "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6");
        invariant(input.requestId.length <= 200, "\u521B\u5EFA\u8BF7\u6C42\u6807\u8BC6\u8FC7\u957F");
        const receipt = state2.staffingBatches?.find((batch) => batch.requestId === input.requestId);
        if (receipt) {
          if (receipt.projectId !== input.projectId || receipt.fingerprint !== fingerprint) throw new WorkforceError("CONFLICT", "\u8FD9\u6B21\u521B\u5EFA\u8BF7\u6C42\u5DF2\u5B8C\u6210\uFF0C\u8BF7\u5230\u9879\u76EE\u56E2\u961F\u67E5\u770B\u5DF2\u521B\u5EFA\u7684\u5B9E\u4F8B\uFF1B\u4FEE\u6539\u5206\u5DE5\u8BF7\u7F16\u8F91\u5B9E\u4F8B\uFF0C\u65B0\u5EFA\u5176\u4ED6\u5458\u5DE5\u8BF7\u91CD\u65B0\u5F00\u59CB\u7EC4\u961F");
          const previous = receipt.employeeIds.map((id) => state2.employees.find((employee) => employee.id === id && employee.projectId === input.projectId));
          if (previous.some((employee) => !employee)) throw new WorkforceError("CONFLICT", "\u8FD9\u6B21\u521B\u5EFA\u8BF7\u6C42\u5DF2\u5B8C\u6210\uFF0C\u4F46\u90E8\u5206\u5458\u5DE5\u5DF2\u88AB\u79FB\u9664\uFF0C\u8BF7\u5237\u65B0\u9879\u76EE\u56E2\u961F\u540E\u91CD\u65B0\u7EC4\u961F");
          return previous;
        }
      }
      const keys2 = /* @__PURE__ */ new Set();
      for (const draft of input.employees) {
        invariant(draft && typeof draft === "object", "\u5F85\u521B\u5EFA\u5458\u5DE5\u5FC5\u987B\u4E3A\u5BF9\u8C61");
        textField(draft.key, "\u5F85\u521B\u5EFA\u5458\u5DE5\u6807\u8BC6");
        invariant(!keys2.has(draft.key), "\u5F85\u521B\u5EFA\u5458\u5DE5\u6807\u8BC6\u91CD\u590D");
        keys2.add(draft.key);
        textField(draft.templateId, "\u6765\u6E90\u6A21\u677F");
        invariant(Number.isSafeInteger(draft.templateVersion) && draft.templateVersion > 0, "\u6765\u6E90\u6A21\u677F\u7248\u672C\u65E0\u6548");
        const template = required(state2.templates, draft.templateId, "\u6A21\u677F");
        invariant(template.status === "ready", "\u53EA\u80FD\u4ECE\u5DF2\u53D1\u5E03\u7684\u53EF\u7528\u6A21\u677F\u521B\u5EFA\u9879\u76EE\u5458\u5DE5");
        if (template.version !== draft.templateVersion) throw new WorkforceError("CONFLICT", `\u201C${template.name}\u201D\u6A21\u677F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6700\u65B0\u7248\u672C\u540E\u521B\u5EFA\u9879\u76EE\u5B9E\u4F8B`);
        invariant(!(draft.managerId !== void 0 && draft.managerKey !== void 0), "\u6C47\u62A5\u5BF9\u8C61\u53EA\u80FD\u9009\u62E9\u4E00\u4F4D\u5458\u5DE5");
        if (draft.managerId !== void 0) {
          textField(draft.managerId, "\u5DF2\u6709\u6C47\u62A5\u5BF9\u8C61");
          invariant(state2.employees.some((employee) => employee.id === draft.managerId && employee.projectId === input.projectId), "\u6C47\u62A5\u5BF9\u8C61\u5FC5\u987B\u662F\u672C\u9879\u76EE\u5458\u5DE5");
        }
        if (draft.managerKey !== void 0) textField(draft.managerKey, "\u672C\u6279\u6C47\u62A5\u5BF9\u8C61");
      }
      const groupId = randomUUID4();
      const created = /* @__PURE__ */ new Map();
      for (const draft of input.employees) {
        const employee = this.addEmployee(state2, { projectId: input.projectId, templateId: draft.templateId, name: draft.name, managerId: draft.managerId }, groupId);
        if (draft.modules !== void 0) employee.modules = clone4(draft.modules);
        if (draft.status !== void 0) employee.status = draft.status;
        created.set(draft.key, employee);
      }
      for (const draft of input.employees) {
        if (draft.managerKey !== void 0) {
          const manager = created.get(draft.managerKey);
          invariant(manager, "\u6C47\u62A5\u5BF9\u8C61\u4E0D\u5728\u672C\u6B21\u9009\u62E9\u7684\u5458\u5DE5\u4E2D");
          created.get(draft.key).managerId = manager.id;
        }
      }
      if (input.requestId !== void 0) (state2.staffingBatches ??= []).push({ requestId: input.requestId, projectId: input.projectId, fingerprint, employeeIds: [...created.values()].map((employee) => employee.id), createdAt: now() });
      return [...created.values()];
    });
  }
  instantiateTeam(projectId, teamTemplateId, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const team = required(state2.teams, teamTemplateId, "\u56E2\u961F");
      checkVersion(team, options2);
      invariant(team.members.length > 0, "\u7A7A\u56E2\u961F\u6CA1\u6709\u53EF\u6DFB\u52A0\u7684\u5458\u5DE5");
      const groupId = randomUUID4();
      const members = /* @__PURE__ */ new Map();
      for (const member of team.members) {
        const employee = this.addEmployee(state2, { projectId, templateId: member.templateId, ...member.name ? { name: member.name } : {} }, groupId);
        employee.legacyTeamKnowledgeEnabled = team.knowledgeEnabled ?? true;
        members.set(member.memberId, employee);
      }
      for (const member of team.members) if (member.reportsTo) members.get(member.memberId).managerId = members.get(member.reportsTo).id;
      return [...members.values()];
    });
  }
  configureProjectTeam(input, options2 = {}) {
    input = clone4(input);
    return this.mutate(options2, (state2) => installProjectTeam(state2, input, (employee, teamId) => this.addEmployee(state2, employee, teamId)));
  }
  async selectConversationWorkflow(input, options2 = {}) {
    input = clone4(input);
    invariant(Number.isSafeInteger(options2.expectedRevision) && options2.expectedRevision >= 0, "\u9009\u62E9\u5DE5\u4F5C\u6D41\u5FC5\u987B\u63D0\u4F9B\u5F53\u524D\u5DE5\u4F5C\u533A\u7248\u672C");
    return this.mutate(options2, (state2) => selectConversationWorkflow(state2, input, (employee, teamId) => this.addEmployee(state2, employee, teamId)));
  }
  async selectConversationWorkflowStep(input, options2 = {}) {
    input = clone4(input);
    invariant(Number.isSafeInteger(options2.expectedRevision) && options2.expectedRevision >= 0, "\u5207\u6362\u6B65\u9AA4\u5FC5\u987B\u63D0\u4F9B\u5F53\u524D\u5DE5\u4F5C\u533A\u7248\u672C");
    return this.mutate(options2, (state2) => selectConversationWorkflowStep(state2, input));
  }
  setProjectTeamKnowledge(input) {
    input = clone4(input);
    return this.mutate({}, (state2) => {
      textField(input.projectId, "\u9879\u76EE ID");
      textField(input.teamId, "\u9879\u76EE\u56E2\u961F ID");
      invariant(typeof input.enabled === "boolean", "\u8D44\u6599\u7BA1\u7406\u5458\u5F00\u5173\u5FC5\u987B\u4E3A\u5E03\u5C14\u503C");
      const team = state2.projectTeams?.find((team2) => team2.id === input.teamId && team2.projectId === input.projectId);
      if (!team) {
        const members = state2.employees.filter((employee) => employee.projectId === input.projectId && employee.teamInstanceId === input.teamId);
        invariant(members.length > 0 && !state2.projectTeams?.some((team2) => team2.id === input.teamId), "\u56E2\u961F\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
        const version = Math.max(...members.map((member) => member.version));
        if (!Number.isSafeInteger(input.version) || input.version !== version) throw new WorkforceError("CONFLICT", "\u9879\u76EE\u56E2\u961F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
        const at = now();
        for (const member of members) {
          member.legacyTeamKnowledgeEnabled = input.enabled;
          member.version++;
          member.updatedAt = at;
        }
        return { id: input.teamId, knowledgeEnabled: input.enabled, version: version + 1 };
      }
      invariant(team, "\u56E2\u961F\u4E0D\u5C5E\u4E8E\u5F53\u524D\u9879\u76EE");
      invariant(team.status !== "cancelled", "\u8BF7\u5148\u6062\u590D\u5DF2\u53D6\u6D88\u7684\u56E2\u961F");
      if (!Number.isSafeInteger(input.version) || input.version !== (team.version ?? 1)) throw new WorkforceError("CONFLICT", "\u9879\u76EE\u56E2\u961F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
      team.knowledgeEnabled = input.enabled;
      team.version = (team.version ?? 1) + 1;
      team.updatedAt = now();
      return team;
    });
  }
  cancelProjectTeams(input) {
    input = clone4(input);
    return this.mutate({}, (state2) => cancelProjectTeams(state2, input));
  }
  updateEmployee(id, patch, options2 = {}) {
    patch = clone4(patch);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const e = required(state2.employees, id, "\u5458\u5DE5");
      checkVersion(e, options2);
      if (patch.name !== void 0) e.name = patch.name;
      if (patch.modules !== void 0) e.modules = patch.modules;
      if (patch.status !== void 0) e.status = patch.status;
      if (patch.managerId === null) delete e.managerId;
      else if (patch.managerId !== void 0) e.managerId = patch.managerId;
      e.version++;
      e.updatedAt = now();
      return e;
    });
  }
  deleteEmployee(id, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const e = required(state2.employees, id, "\u5458\u5DE5");
      checkVersion(e, options2);
      invariant(!state2.conversationEmployees?.some((binding) => binding.employeeId === id), "\u8BE5\u5458\u5DE5\u6B63\u5728\u5E38\u9A7B\u5BF9\u8BDD\uFF0C\u8BF7\u5148\u9000\u51FA\u5E38\u9A7B");
      invariant(!state2.projectTeams?.some((team) => team.members.some((member) => member.employeeId === id)), "\u8BE5\u5458\u5DE5\u5C5E\u4E8E\u9879\u76EE\u56E2\u961F\uFF0C\u8BF7\u6682\u505C\u5458\u5DE5\u4EE5\u4FDD\u7559\u56E2\u961F\u548C\u5DE5\u4F5C\u6D41\u5173\u7CFB");
      invariant(!state2.employees.some((other) => other.managerId === id), "\u8BF7\u5148\u8C03\u6574\u4E0B\u5C5E\u7684\u6C47\u62A5\u5173\u7CFB");
      invariant(!state2.workState?.tasks.some((task) => task.employeeId === id), "\u8BE5\u5458\u5DE5\u5DF2\u6709\u9879\u76EE\u4EFB\u52A1\uFF0C\u8BF7\u4FDD\u7559\u5458\u5DE5\u5E76\u6682\u505C\u4EE5\u4FDD\u62A4\u4EFB\u52A1\u5386\u53F2");
      invariant(!state2.runs.some((r) => r.employeeId === id) && !state2.memories.some((m) => m.employeeId === id), "\u8BE5\u5458\u5DE5\u5DF2\u6709\u5DE5\u4F5C\u6216\u8BB0\u5FC6\u8BB0\u5F55\uFF0C\u8BF7\u6682\u505C\u5458\u5DE5\u4EE5\u4FDD\u7559\u5386\u53F2");
      state2.employees = state2.employees.filter((other) => other.id !== id);
    });
  }
  listMemories(projectId, employeeId) {
    required(this.state.projects, projectId, "\u9879\u76EE");
    if (employeeId) invariant(this.state.employees.some((e) => e.id === employeeId && e.projectId === projectId), "\u4E0D\u80FD\u8BFB\u53D6\u5176\u4ED6\u9879\u76EE\u5458\u5DE5\u7684\u8BB0\u5FC6");
    return clone4(this.state.memories.filter((m) => m.projectId === projectId && (m.scope === "project" || employeeId !== void 0 && m.employeeId === employeeId)));
  }
  saveMemory(input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, async (state2) => {
      const project = required(state2.projects, input.projectId, "\u9879\u76EE");
      const old = input.id ? required(state2.memories, input.id, "\u8BB0\u5FC6") : void 0;
      if (old) {
        checkVersion(old, options2);
        invariant(old.projectId === input.projectId && old.scope === input.scope && old.employeeId === input.employeeId, "\u4E0D\u80FD\u6539\u53D8\u8BB0\u5FC6\u7684\u9879\u76EE\u6216\u5F52\u5C5E\u8303\u56F4");
      }
      invariant(input.source && typeof input.source === "object", "\u8BB0\u5FC6\u5FC5\u987B\u63D0\u4F9B\u6838\u9A8C\u6765\u6E90");
      if (input.source.kind === "project-file") {
        validateRelativePath(input.source.path);
        const root = await realpath(project.rootPath);
        const file2 = await realpath(resolve(root, input.source.path));
        const rel = relative(root, file2);
        invariant(rel !== "" && rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel), "\u8BB0\u5FC6\u6765\u6E90\u6587\u4EF6\u5FC5\u987B\u4F4D\u4E8E\u672C\u9879\u76EE\u5185");
        invariant((await stat(file2)).isFile(), "\u8BB0\u5FC6\u6765\u6E90\u5FC5\u987B\u4E3A\u771F\u5B9E\u6587\u4EF6");
      }
      const date2 = now();
      const entry = { id: old?.id ?? randomUUID4(), projectId: input.projectId, scope: input.scope, ...input.employeeId ? { employeeId: input.employeeId } : {}, title: input.title, content: input.content, source: input.source, verifiedAt: date2, version: (old?.version ?? 0) + 1, createdAt: old?.createdAt ?? date2, updatedAt: date2 };
      if (old) state2.memories[state2.memories.indexOf(old)] = entry;
      else state2.memories.push(entry);
      return entry;
    });
  }
  deleteMemory(id, options2 = {}) {
    return this.mutate(options2, (state2) => {
      const memory = required(state2.memories, id, "\u8BB0\u5FC6");
      checkVersion(memory, options2);
      state2.memories = state2.memories.filter((m) => m.id !== id);
    });
  }
  createRun(input, options2 = {}) {
    input = clone4(input);
    return this.mutate(options2, (state2) => {
      const e = required(state2.employees, input.employeeId, "\u5458\u5DE5");
      invariant(e.projectId === input.projectId, "\u4E0D\u80FD\u5728\u5176\u4ED6\u9879\u76EE\u8FD0\u884C\u5458\u5DE5");
      invariant(e.status === "active", "\u8BE5\u5458\u5DE5\u5C1A\u672A\u542F\u7528");
      const parent = input.parentRunId ? state2.runs.find((run) => run.id === input.parentRunId && run.projectId === input.projectId) : void 0;
      if (parent?.conversationWorkflow && !input.conversationWorkflow) input.conversationWorkflow = clone4(parent.conversationWorkflow);
      validateConversationWorkflowRun(state2, input);
      if (input.conversationEmployee) {
        const link = input.conversationEmployee;
        if (link.invocation === "temporary") {
          validateTemporaryEmployeeTurnKey(link.sessionId, link.turnKey);
          invariant(!e.teamInstanceId && !e.managerId, "\u4E34\u65F6\u8C03\u7528\u53EA\u80FD\u9009\u62E9\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u72EC\u7ACB\u5458\u5DE5");
          if (link.mode !== "execute" || e.version !== link.employeeVersion) throw new WorkforceError("CONFLICT", "\u4E34\u65F6\u5458\u5DE5\u914D\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
        } else {
          const binding = state2.conversationEmployees?.find((entry2) => entry2.sessionId === link.sessionId && entry2.projectId === input.projectId);
          if (!binding || binding.employeeId !== e.id || binding.mode !== link.mode || binding.version !== link.bindingVersion) throw new WorkforceError("CONFLICT", "\u5E38\u9A7B\u5458\u5DE5\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
        }
        invariant(!input.parentRunId, "\u5E38\u9A7B\u5458\u5DE5\u5DE5\u4F5C\u5FC5\u987B\u7531\u539F\u751F\u5BF9\u8BDD\u53D1\u8D77");
      }
      const date2 = now();
      const entry = {
        id: randomUUID4(),
        projectId: input.projectId,
        employeeId: e.id,
        request: input.request,
        status: "queued",
        employeeSnapshot: clone4(e),
        artifacts: [],
        version: 1,
        createdAt: date2,
        updatedAt: date2,
        ...input.parentRunId ? { parentRunId: input.parentRunId } : {},
        ...input.conversationWorkflow ? { conversationWorkflow: input.conversationWorkflow } : {},
        ...input.conversationEmployee ? { conversationEmployee: clone4(input.conversationEmployee) } : {}
      };
      state2.runs.push(entry);
      return entry;
    });
  }
  updateRun(id, input, options2 = {}) {
    const update = typeof input === "function" ? input : clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const run = required(state2.runs, id, "\u5DE5\u4F5C");
      checkVersion(run, options2);
      invariant(!["succeeded", "failed", "cancelled"].includes(run.status), "\u5DF2\u7ED3\u675F\u5DE5\u4F5C\u4E0D\u80FD\u4FEE\u6539\uFF0C\u8BF7\u521B\u5EFA\u65B0\u7684\u6267\u884C\u8BB0\u5F55");
      const patch = typeof update === "function" ? update(run) : update;
      if (patch.status && state2.projectTeams?.some((team) => team.status === "cancelled" && team.members.some((member) => member.employeeId === run.employeeId))) patch.status = "cancelled";
      const transitions = { queued: ["running", "failed", "cancelled"], running: ["blocked", "awaiting-review", "failed", "cancelled"], blocked: ["running", "failed", "cancelled"], "awaiting-review": ["running", "failed", "cancelled"], succeeded: [], failed: [], cancelled: [] };
      if (patch.status !== void 0 && patch.status !== run.status) {
        invariant(transitions[run.status].includes(patch.status), `\u4E0D\u80FD\u4ECE ${run.status} \u8F6C\u4E3A ${patch.status}`);
        run.status = patch.status;
      }
      for (const key of ["sessionId", "artifacts", "error", "output", "usage", "activity", "startedAt", "finishedAt"]) if (patch[key] !== void 0) Object.assign(run, { [key]: patch[key] });
      if (run.status === "running" && !run.startedAt) run.startedAt = now();
      if (["failed", "cancelled"].includes(run.status) && !run.finishedAt) run.finishedAt = now();
      run.version++;
      run.updatedAt = now();
      return run;
    });
  }
  /** Consulting finishes in the native conversation; no artifact review is invented. */
  completeConversationConsultation(id, result) {
    result = clone4(result);
    return this.mutate({}, (state2) => {
      const run = required(state2.runs, id, "\u5DE5\u4F5C");
      invariant(run.conversationEmployee?.mode === "consult", "\u53EA\u6709\u5E38\u9A7B\u5458\u5DE5\u54A8\u8BE2\u53EF\u901A\u8FC7\u6B64\u5165\u53E3\u5B8C\u6210");
      invariant(run.status === "running", "\u53EA\u6709\u6B63\u5728\u6267\u884C\u7684\u54A8\u8BE2\u53EF\u4EE5\u5B8C\u6210");
      invariant(run.artifacts.length === 0 && run.acceptance === void 0, "\u54A8\u8BE2\u4E0D\u80FD\u5305\u542B\u5DE5\u4F5C\u4EA4\u4ED8\u6216\u9A8C\u6536\u8BB0\u5F55");
      run.status = "succeeded";
      if (result.output !== void 0) run.output = result.output;
      if (result.usage !== void 0) run.usage = result.usage;
      run.finishedAt = result.finishedAt ?? now();
      run.updatedAt = now();
      run.version++;
      return run;
    }, (state2) => state2.runs.find((run) => run.id === id && run.conversationEmployee?.mode === "consult" && run.status === "succeeded"));
  }
  reviewRun(id, input, options2 = {}) {
    input = clone4(input);
    options2 = clone4(options2);
    return this.mutate(options2, (state2) => {
      const run = required(state2.runs, id, "\u5DE5\u4F5C");
      checkVersion(run, options2);
      invariant(!run.workflow, "\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u5FC5\u987B\u901A\u8FC7\u5DE5\u4F5C\u6D41\u9A8C\u6536\u5165\u53E3\u5904\u7406");
      invariant(!run.workTaskId, "\u9879\u76EE\u4EFB\u52A1\u5FC5\u987B\u901A\u8FC7\u4EA4\u4ED8\u9A8C\u6536\u5165\u53E3\u5904\u7406");
      invariant(run.status === "awaiting-review", "\u53EA\u6709\u5F85\u9A8C\u6536\u5DE5\u4F5C\u53EF\u4EE5\u9A8C\u6536");
      invariant(input.decision === "accepted" || input.decision === "rejected", "\u9A8C\u6536\u51B3\u5B9A\u65E0\u6548");
      textField(input.reviewer, "\u9A8C\u6536\u4EBA");
      if (input.decision === "accepted") invariant(run.artifacts.length > 0 || Boolean(run.output?.trim()), "\u7F3A\u5C11\u53EF\u9A8C\u6536\u7684\u4EA4\u4ED8\u5185\u5BB9");
      run.acceptance = { decision: input.decision, reviewer: input.reviewer, note: input.note ?? "", at: now() };
      run.status = input.decision === "accepted" ? "succeeded" : "failed";
      run.finishedAt = now();
      run.version++;
      run.updatedAt = now();
      reviewConversationWorkflowRun(state2, run);
      return run;
    });
  }
};

// src/domain/software-defaults-upgrade.ts
import { createHash as createHash3 } from "node:crypto";
var legacySignatures = {
  "team-template-software": "5357a0b091c193c47f1e56202e3670a6053eb710cff12c81182cc984f6faf279",
  "workflow-template-software": "efcc468ae5f19dc65857aaa8705998e01aae4133911ee30890b3a9eb2e15ef9f",
  "workflow-template-defect-repair": "fbecbd5f85ff62106204f904ea3dd125ccd3e5d04ca2b0abe097a7373bea5004"
};
function canonical2(value) {
  if (Array.isArray(value)) return value.map(canonical2);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, entry]) => [key, canonical2(entry)]));
  return value;
}
function content(value) {
  const { version, createdAt, updatedAt, ...body } = value;
  return body;
}
function untouchedLegacy(value) {
  return !!value && value.version === 1 && createHash3("sha256").update(JSON.stringify(canonical2(content(value)))).digest("hex") === legacySignatures[value.id];
}
function definition(value) {
  if (Array.isArray(value)) return value.map(definition);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => !["version", "sourceTeamVersion", "sourceTemplateVersion", "createdAt", "updatedAt"].includes(key)).sort(([a], [b]) => a.localeCompare(b)).map(([key, entry]) => [key, definition(entry)]));
}
function sameDefinition(left, right) {
  return JSON.stringify(definition(left)) === JSON.stringify(definition(right));
}
function adoptedMainIsUntouched(state2, template) {
  const snapshot = template.team;
  if (!snapshot) return false;
  for (const instance of state2.conversationWorkflows?.instances.filter((value) => value.workflowTemplateId === template.id) ?? []) {
    const team = state2.projectTeams?.find((value) => value.id === instance.projectTeamId && value.projectId === instance.projectId);
    const workflow = team?.workflows.find((value) => value.id === instance.workflowId);
    if (!team || !workflow || instance.definitionSource !== "library" || instance.workflowTemplateVersion !== template.version || instance.sourceTeamId !== snapshot.sourceTeamId || instance.sourceTeamVersion !== snapshot.sourceTeamVersion || instance.completions.length || team.status !== "active" || (team.version ?? 1) !== 1 || team.name !== snapshot.name || team.knowledgeEnabled !== snapshot.knowledgeEnabled || team.teamTemplateVersion !== snapshot.sourceTeamVersion || team.workflows.length !== 1 || workflow.name !== template.name || (workflow.version ?? 1) !== 1 || workflow.maxAttempts !== template.maxAttempts || workflow.templateWorkflowVersion !== template.version || team.members.length !== snapshot.members.length) return false;
    const bindings = new Map(team.members.map((member) => [member.memberId, member.employeeId]));
    const employeeIds = new Set(bindings.values());
    if (new Set(bindings.values()).size !== snapshot.members.length) return false;
    for (const member of snapshot.members) {
      const employee = state2.employees.find((value) => value.id === bindings.get(member.memberId));
      const source = state2.templates.find((value) => value.id === member.templateId);
      if (!employee || !source || employee.templateId !== member.templateId || employee.projectId !== instance.projectId || employee.teamInstanceId !== team.id || employee.status !== "active" || employee.version !== 1 || employee.templateVersion !== source.version || employee.name !== (member.name ?? source.name) || employee.managerId !== (member.reportsTo ? bindings.get(member.reportsTo) : void 0) || JSON.stringify(canonical2(employee.modules)) !== JSON.stringify(canonical2(source.modules))) return false;
    }
    if (state2.runs.some((run) => run.conversationWorkflow?.instanceId === instance.id || employeeIds.has(run.employeeId)) || state2.workflowRuns?.some((run) => run.projectTeamId === team.id) || state2.workState?.tasks.some((task) => !!task.employeeId && employeeIds.has(task.employeeId))) return false;
    const expectedSteps = template.steps.map(({ roleId, ...step }) => {
      const memberId = template.roles.find((role) => role.id === roleId)?.memberId;
      return { ...step, employeeId: memberId ? bindings.get(memberId) : void 0 };
    });
    if (!sameDefinition(workflow.steps, expectedSteps)) return false;
  }
  return true;
}
function planSoftwareDefaultsUpgrade(state2, now2) {
  const target = createSeedState(now2);
  const plan2 = { templateUpdates: [], removeWorkflowIds: [], skipped: [] };
  for (const role of software_development_presets_default.roles) {
    const id = `employee-template-${role.role}`;
    const existing = state2.templates.find((template) => template.id === id);
    if (!existing || existing.status !== "ready" || !existing.modules.capabilities.skills.some((skill) => skill.id === role.required)) continue;
    const additions = softwareKnowledgeSources(role.role).filter((source) => !existing.modules.knowledge.sources.some((saved) => saved.id === source.id));
    if (!additions.length) continue;
    const update = structuredClone(existing);
    update.modules.knowledge.sources.push(...additions);
    update.version++;
    update.updatedAt = now2;
    plan2.templateUpdates.push(update);
  }
  const existingTeam = state2.teams.find((team) => team.id === SOFTWARE_TEAM_ID);
  const existingWorkflow = state2.workflowTemplates?.find((flow) => flow.id === "workflow-template-software");
  const targetTeam = target.teams[0];
  const targetWorkflow = target.workflowTemplates[0];
  if (untouchedLegacy(existingTeam) && untouchedLegacy(existingWorkflow) && adoptedMainIsUntouched(state2, existingWorkflow)) {
    const teamUpdate = { ...structuredClone(targetTeam), version: existingTeam.version + 1, createdAt: existingTeam.createdAt };
    const workflowUpdate = { ...structuredClone(targetWorkflow), version: existingWorkflow.version + 1, createdAt: existingWorkflow.createdAt };
    workflowUpdate.team.sourceTeamVersion = teamUpdate.version;
    teamUpdate.workflows.forEach((flow) => {
      flow.sourceTemplateVersion = workflowUpdate.version;
    });
    plan2.teamUpdate = teamUpdate;
    plan2.workflowUpdate = workflowUpdate;
  } else {
    if (existingTeam && !sameDefinition(existingTeam, targetTeam)) plan2.skipped.push("\u8F6F\u4EF6\u5F00\u53D1\u56E2\u5DF2\u4FEE\u6539\u6216\u4E0D\u518D\u662F\u5DF2\u77E5\u539F\u59CB\u9ED8\u8BA4\u5B9A\u4E49\uFF0C\u4FDD\u7559\u73B0\u6709\u56E2\u961F\u3002");
    if (existingWorkflow && !sameDefinition(existingWorkflow, targetWorkflow)) plan2.skipped.push("\u8F6F\u4EF6\u5DE5\u7A0B\u5DE5\u4F5C\u6D41\u5DF2\u4FEE\u6539\u6216\u5176\u56E2\u961F\u4E0D\u662F\u5DF2\u77E5\u539F\u59CB\u9ED8\u8BA4\u5B9A\u4E49\uFF0C\u4FDD\u7559\u73B0\u6709\u6D41\u7A0B\u3002");
    if (untouchedLegacy(existingWorkflow) && !adoptedMainIsUntouched(state2, existingWorkflow)) plan2.skipped.push("\u8F6F\u4EF6\u5DE5\u7A0B\u5DF2\u6709\u6267\u884C\u8BB0\u5F55\u6216\u91C7\u7528\u540E\u7684\u4EBA\u5458\u3001\u5C42\u7EA7\u6216\u6D41\u7A0B\u5DF2\u4FEE\u6539\uFF0C\u4FDD\u7559\u73B0\u6709\u9879\u76EE\u5B9A\u4E49\u4E0E\u5386\u53F2\u3002");
  }
  const defect = state2.workflowTemplates?.find((flow) => flow.id === "workflow-template-defect-repair");
  if (defect) {
    const adopted = state2.conversationWorkflows?.instances.some((instance) => instance.workflowTemplateId === defect.id) || state2.teams.some((team) => (team.id !== SOFTWARE_TEAM_ID || !plan2.teamUpdate) && team.workflows?.some((flow) => flow.sourceTemplateId === defect.id));
    if (untouchedLegacy(defect) && !adopted) plan2.removeWorkflowIds.push(defect.id);
    else plan2.skipped.push("\u7F3A\u9677\u4FEE\u590D\u6D41\u7A0B\u5DF2\u4FEE\u6539\u6216\u5DF2\u88AB\u91C7\u7528\uFF0C\u4FDD\u7559\u5176\u5B9A\u4E49\u4E0E\u5386\u53F2\u3002");
  }
  return plan2;
}
function applySoftwareDefaultsUpgrade(state2, plan2) {
  for (const update of plan2.templateUpdates) if (state2.templates.find((value) => value.id === update.id)?.version !== update.version - 1) throw new Error("\u5458\u5DE5\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u89C4\u5212\u9ED8\u8BA4\u5185\u5BB9\u66F4\u65B0\u3002");
  if (plan2.teamUpdate && !untouchedLegacy(state2.teams.find((value) => value.id === plan2.teamUpdate.id))) throw new Error("\u56E2\u961F\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u89C4\u5212\u9ED8\u8BA4\u5185\u5BB9\u66F4\u65B0\u3002");
  if (plan2.workflowUpdate) {
    const existing = state2.workflowTemplates?.find((value) => value.id === plan2.workflowUpdate.id);
    if (!untouchedLegacy(existing) || !adoptedMainIsUntouched(state2, existing)) throw new Error("\u5DE5\u4F5C\u6D41\u6216\u9879\u76EE\u91C7\u7528\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u89C4\u5212\u9ED8\u8BA4\u5185\u5BB9\u66F4\u65B0\u3002");
  }
  for (const id of plan2.removeWorkflowIds) if (!untouchedLegacy(state2.workflowTemplates?.find((value) => value.id === id))) throw new Error("\u5F85\u79FB\u9664\u5DE5\u4F5C\u6D41\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u89C4\u5212\u9ED8\u8BA4\u5185\u5BB9\u66F4\u65B0\u3002");
  for (const update of plan2.templateUpdates) state2.templates[state2.templates.findIndex((value) => value.id === update.id)] = structuredClone(update);
  if (plan2.teamUpdate) state2.teams[state2.teams.findIndex((value) => value.id === plan2.teamUpdate.id)] = structuredClone(plan2.teamUpdate);
  if (plan2.workflowUpdate) state2.workflowTemplates[state2.workflowTemplates.findIndex((value) => value.id === plan2.workflowUpdate.id)] = structuredClone(plan2.workflowUpdate);
  state2.workflowTemplates = state2.workflowTemplates?.filter((flow) => !plan2.removeWorkflowIds.includes(flow.id));
}

// src/tools/upgrade-software-defaults.ts
var args = process.argv.slice(2);
var options = /* @__PURE__ */ new Map();
for (let index = 0; index < args.length; index++) {
  const arg = args[index];
  if (arg === "--dry-run" || arg === "--host-stopped") options.set(arg, true);
  else if (arg === "--state" && args[index + 1] && !args[index + 1].startsWith("--")) options.set(arg, args[++index]);
  else throw new Error("\u7528\u6CD5\uFF1Anode lib/upgrade-software-defaults.js --state /absolute/plugin/state.json --dry-run | --host-stopped");
}
if (typeof options.get("--state") !== "string") throw new Error("\u5FC5\u987B\u660E\u786E\u6307\u5B9A\u672C\u63D2\u4EF6 state.json \u8DEF\u5F84\u3002");
var file = resolve2(options.get("--state"));
await access(file);
var original = await readFile2(file, "utf8");
var state = JSON.parse(original);
validateState(state);
var plan = planSoftwareDefaultsUpgrade(state, (/* @__PURE__ */ new Date()).toISOString());
var changed = plan.templateUpdates.length || plan.teamUpdate || plan.workflowUpdate || plan.removeWorkflowIds.length;
console.log(JSON.stringify({
  statePath: file,
  templates: plan.templateUpdates.map((item) => item.id),
  team: plan.teamUpdate?.id,
  workflow: plan.workflowUpdate?.id,
  removedWorkflows: plan.removeWorkflowIds,
  skipped: plan.skipped,
  changed: !!changed
}, null, 2));
if (!options.has("--dry-run") && changed) {
  if (!options.has("--host-stopped")) throw new Error("\u5148\u9000\u51FA\u4F7F\u7528\u8BE5\u72B6\u6001\u7684 Desktop / Web \u5BBF\u4E3B\uFF0C\u518D\u4F20 --host-stopped\u3002\u53EF\u5148\u7528 --dry-run \u68C0\u67E5\u66F4\u65B0\u8303\u56F4\u3002");
  const backup = `${file}.before-defaults-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.json`;
  await writeFile(backup, original, { flag: "wx", mode: 384 });
  try {
    await writeFile(`${backup}.owner.json`, JSON.stringify({
      schemaVersion: 1,
      plugin: "dsh-plugin-composable-workforce",
      kind: "software-defaults-backup",
      statePath: file,
      backupName: basename(backup),
      sha256: createHash4("sha256").update(original).digest("hex")
    }), { flag: "wx", mode: 384 });
  } catch (error) {
    await unlink2(backup);
    throw error;
  }
  console.log(JSON.stringify({ backupCreated: backup }));
  const store = await WorkforceStore.open(file);
  if (store.revision !== state.revision) throw new Error("\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u53D6\u6D88\u66F4\u65B0\uFF1B\u8BF7\u91CD\u65B0\u68C0\u67E5\u3002");
  await store.transaction((candidate) => applySoftwareDefaultsUpgrade(candidate, plan), { expectedRevision: state.revision });
  console.log(JSON.stringify({ updated: true, backup, revision: store.revision }));
}
