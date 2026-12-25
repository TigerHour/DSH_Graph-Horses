import { useId, useRef, useState } from 'react';
import type { WorkforceState } from '../domain/types.js';
import { useI18n } from './i18n.js';
import { Icon } from './icons.js';
import './getting-started.css';

export function showOnFirstVisit(state: WorkforceState): boolean {
  return state.employees.length === 0 && state.runs.length === 0;
}

/** Ephemeral help only. Opening the guide never creates an employee, task or model request. */
export function GettingStarted({ state, initiallyOpen }: { state: WorkforceState; initiallyOpen: boolean }) {
  const { t, locale } = useI18n();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(initiallyOpen);
  const [project, setProject] = useState(false);
  const person = state.templates.find(row => row.status === 'ready');
  const workflow = state.workflowTemplates?.find(row => row.steps.length > 0);
  const title = project ? workflow?.name : person?.name;
  const instruction = project
    ? workflow ? t('在项目对话的输入框旁打开工作流，选择“{name}”，再发送任务。', { name: workflow.name })
      : t('在下方的工作流库中创建一条工作流，再到项目对话里选择它。')
    : person ? t('打开 Chat 对话，输入 @ 并从列表选择“{name}”，再输入问题。', { name: person.name })
      : t('在下方的自由职业人库中创建并启用一个岗位，再回到 Chat 输入 @ 选择它。');
  const example = project ? t('请为一个待办清单应用列出三条可验收的需求，先不修改文件。')
    : t('帮我把一次产品发布拆成三个步骤，每步给出一个检查点。');
  const close = () => { setOpen(false); trigger.current?.focus(); };
  return <div className="wf-intro" onKeyDown={event => {
    if (open && event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); }
  }}>
    <header className="wf-graph-header">
      <div className="wf-graph-brand"><h1>graph_horses</h1></div>
      <button type="button" className="wf-intro-trigger" ref={trigger} aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(value => !value)}>{t('快速上手')}<Icon name="chevron" size={14} /></button>
    </header>
    <section id={id} className="wf-intro-guide" aria-label={t('快速上手')} hidden={!open}>
      <div role="group" aria-label={t('选择使用方式')} className="wf-intro-modes">
        <button type="button" aria-pressed={!project} onClick={() => setProject(false)}><Icon name="person" size={15} />{t('在 Chat 调用员工')}</button>
        <button type="button" aria-pressed={project} onClick={() => setProject(true)}><Icon name="network" size={15} />{t('在项目中用工作流')}</button>
      </div>
      <p>{instruction}</p>
      {title && open && <Example key={locale + example} text={example} />}
    </section>
  </div>;
}

function Example({ text }: { text: string }) {
  const { t } = useI18n();
  const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'manual'>('idle');
  const content = useRef<HTMLSpanElement>(null);
  const copy = async () => {
    setStatus('copying');
    try { await navigator.clipboard.writeText(text); setStatus('copied'); }
    catch {
      setStatus('manual');
      if (content.current) window.getSelection()?.selectAllChildren(content.current);
    }
  };
  return <div className="wf-intro-sample">
    <span ref={content}>{text}</span>
    <button type="button" aria-live="polite" disabled={status === 'copying'} onClick={() => void copy()}>
      {status === 'copied' ? <><Icon name="check" size={15} />{t('已复制')}</> : status === 'manual' ? t('请手动复制示例') : t('复制示例')}
    </button>
  </div>;
}
