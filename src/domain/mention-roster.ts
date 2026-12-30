import type { ProjectEmployee, WorkforceState } from './types.js';
import { temporaryEmployeeMentionAliases } from './conversation-employee.js';

/** Detached strings only. No task history, permissions, knowledge, or role configuration. */
export interface MentionRow {
  kind: 'employee' | 'template';
  id: string;
  projectId: string;
  name: string;
  alias: string;
  templateName: string;
  description: string;
  value: string;
  standaloneOnly: boolean;
}

export function employeeAliases(employees: readonly ProjectEmployee[]): Map<string, ProjectEmployee> {
  const names = employees.map(row => row.name.replace(/\s+/g, '_'));
  const counts = new Map<string, number>();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  const result = new Map<string, ProjectEmployee>();
  employees.forEach((employee, i) => {
    const name = names[i]!;
    let alias = (counts.get(name) ?? 0) > 1 ? `${name}·${employee.id.slice(-6)}` : name;
    while (result.has(alias)) alias += `-${employee.id}`;
    result.set(alias, employee);
  });
  return result;
}

export function mentionRoster(state: WorkforceState, projectId: string, standaloneOnly: boolean): MentionRow[] {
  const active = state.employees.filter(row => row.projectId === projectId && row.status === 'active');
  if (standaloneOnly) {
    const templates = new Map(active.map(e => [e.id, e.templateName]));
    return Array.from(temporaryEmployeeMentionAliases(state, projectId), ([alias, row]) => ({
      alias, projectId, standaloneOnly, id: row.id, kind: row.kind, name: row.name, description: row.description,
      templateName: row.kind === 'employee' ? templates.get(row.id) ?? row.name : row.name,
      value: `${row.kind}:${row.id}`,
    }));
  }
  return Array.from(employeeAliases(active), ([alias, row]) => ({
    alias, projectId, standaloneOnly, id: row.id, kind: 'employee', name: row.name, value: row.id,
    templateName: row.templateName, description: row.modules.responsibilities.mission,
  }));
}
