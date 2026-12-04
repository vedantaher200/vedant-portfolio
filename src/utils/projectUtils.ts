import type { ProjectStatus } from '../types/portfolio';

export function getStatusBadgeClass(status: ProjectStatus): string {
  switch (status) {
    case 'Completed':
    case 'Deployed':
      return 'badge-emerald';
    case 'Prototype':
      return 'badge-amber';
    case 'In Development':
      return 'badge-cyan';
  }
}
