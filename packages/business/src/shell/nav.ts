import type { ReactNode } from 'react';
export interface NavItem {
  key: string;
  label: string;
  /** 双列导航左列的简称，最多 3 个字；不填时取名称前两个字。 */
  shortLabel?: string;
  icon?: ReactNode;
  href?: string;
  children?: NavItem[];
  group?: string;
  badge?: number;
  hidden?: boolean;
}
export function visibleNav(items: NavItem[]): NavItem[] {
  return items
    .filter((item) => !item.hidden)
    .map((item) => ({
      ...item,
      children: item.children
        ?.filter((child) => !child.hidden)
        .map((child) => ({ ...child, children: undefined })),
    }))
    .filter((item) => !item.children || item.children.length > 0);
}
export function navPages(items: NavItem[]) {
  return visibleNav(items).flatMap((item) =>
    item.children?.length ? item.children : [item],
  );
}
export function navPath(items: NavItem[], key: string): NavItem[] {
  for (const item of visibleNav(items)) {
    if (item.key === key) return [item];
    const child = item.children?.find((entry) => entry.key === key);
    if (child) return [item, child];
  }
  return [];
}
export function menuKeys(
  event: React.KeyboardEvent,
  onRight?: () => void,
  onLeft?: () => void,
) {
  if (event.key === 'ArrowRight' && onRight) {
    event.preventDefault();
    onRight();
    return;
  }
  if (event.key === 'ArrowLeft' && onLeft) {
    event.preventDefault();
    onLeft();
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const menu = event.currentTarget.closest('[role="menu"]');
  const buttons = [
    ...(menu?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []),
  ].filter(
    (element) =>
      element.getClientRects().length && !element.hasAttribute('disabled'),
  );
  const index = buttons.indexOf(event.currentTarget as HTMLElement);
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? buttons.length - 1
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) %
          buttons.length;
  event.preventDefault();
  event.stopPropagation();
  buttons[next]?.focus();
}
