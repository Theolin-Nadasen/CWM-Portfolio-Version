import type { Project } from '../data/projects';

export function getProjectCategory(project: Project): string {
  if (project.tags.includes('Watch Face')) return 'Watch faces';
  if (project.tags.includes('Game')) return 'Games';
  if (project.tags.includes('Web App')) return 'Web tools';
  return 'Apps';
}

export function isPlayStoreUrl(url?: string): boolean {
  return Boolean(url && url.includes('play.google.com'));
}
