import type { ProjectEmployee, WorkforceRun, WorkforceState } from './types.js';

/** Compile a single synchronous roster check. Never retain grants across turns or awaits. */
export function createDelegationPolicy(
  state: WorkforceState, run: WorkforceRun, authorities: readonly ProjectEmployee[],
  activeEmployeeIds: readonly string[] = [],
): (target: ProjectEmployee) => boolean {
  const active = run.conversationWorkflow ? new Set(activeEmployeeIds) : undefined;
  const employees = active && new Map(state.employees.filter(item => item.projectId === run.projectId).map(item => [item.id, item]));
  const teams = new Map<string, ReadonlySet<string>>();
  for (const team of state.projectTeams ?? []) {
    if (team.projectId !== run.projectId || team.status === 'cancelled') continue;
    const members = new Set(team.members.map(member => member.employeeId));
    for (const id of members) if (!teams.has(id)) teams.set(id, members);
  }
  const grants = authorities.map(employee => ({
    employee, team: teams.get(employee.id), permitted: new Set(employee.modules.collaboration.allowedTemplateIds),
  }));

  return target => {
    if (target.projectId !== run.projectId || target.status !== 'active' || !grants.length) return false;
    if (active && employees) {
      if (!active.has(target.id)) return false;
      // Workflow delegates must report to every delegating authority. A sibling
      // in the same installed team is not enough, even if its step is active.
      const managers = new Set<string>();
      let manager = target.managerId;
      while (manager) {
        if (manager === target.id || managers.has(manager)) return false;
        managers.add(manager);
        manager = employees.get(manager)?.managerId;
      }
      if (grants.some(({ employee }) => !managers.has(employee.id))) return false;
    }
    return grants.every(({ employee, team, permitted }) => {
      if (permitted.size) return permitted.has(target.templateId);
      return team?.has(target.id) || (!!employee.teamInstanceId && employee.teamInstanceId === target.teamInstanceId)
        || target.managerId === employee.id || employee.managerId === target.id
        || (!!employee.managerId && employee.managerId === target.managerId);
    });
  };
}
