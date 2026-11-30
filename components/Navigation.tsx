import { useLayoutEffect, useReducer, useRef, type HTMLAttributes, type MouseEvent } from 'react';
import { Menu, type MenuItem } from './Overlays';
import { Icon, IconButton, type IconName } from './Actions';

export interface NavAction extends Omit<MenuItem, 'onSelect'> { onSelect: (trigger: HTMLButtonElement) => void }
export interface NavItem { id: string; label: string; href: string; disabled?: boolean; icon?: IconName; actions?: readonly NavAction[]; children?: readonly NavItem[] }
export interface NavGroup { label: string; items: readonly NavItem[] }
export interface SideNavProps extends HTMLAttributes<HTMLElement> {
  groups: readonly NavGroup[]; currentId: string;
  onNavigate?: (item: NavItem, event: MouseEvent<HTMLAnchorElement>) => void;
}
export function SideNav({ groups, currentId, onNavigate, className = '', 'aria-label': label = '主导航', ...props }: SideNavProps) {
  return <nav {...props} aria-label={label} className={`rhine-side-nav ${className}`}>
    {groups.map(group => <div className="rhine-side-nav__group" key={group.label}><p>{group.label}</p><ul>
      {group.items.map(item => <SideNavRow key={item.id} item={item} currentId={currentId} onNavigate={onNavigate} />)}
    </ul></div>)}
  </nav>;
}

function SideNavRow({ item, currentId, onNavigate, ancestorDisabled = false }: { item: NavItem; currentId: string; onNavigate?: SideNavProps['onNavigate']; ancestorDisabled?: boolean }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const hasActions = !!item.actions?.length;
  const disabled = ancestorDisabled || item.disabled;
  const current = currentId === item.id;
  return <li>
    <div className={hasActions ? 'rhine-side-nav__row--actions' : undefined}>
      <a href={disabled ? undefined : item.href} role={disabled ? 'link' : undefined} aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : undefined} aria-current={current ? 'page' : undefined} onClick={event => { if (disabled) { event.preventDefault(); event.stopPropagation(); return; } onNavigate?.(item, event); }} onAuxClick={event => { if (disabled) { event.preventDefault(); event.stopPropagation(); } }}>{item.icon && <Icon name={item.icon} size={20}/>}<span className="rhine-side-nav__label">{item.label}</span></a>
      {hasActions && <Menu label={`${item.label}：操作`} trigger={<IconButton ref={trigger} disabled={disabled} label={`${item.label}：更多操作`} icon="more" />} items={item.actions!.map(action => ({ ...action, disabled: disabled || action.disabled, onSelect: () => { if (!disabled && trigger.current) action.onSelect(trigger.current); } }))} />}
    </div>
    {!!item.children?.length && <ul className="rhine-side-nav__children" aria-label={`${item.label}子导航`}>{item.children.map(child => <SideNavRow key={child.id} item={child} currentId={currentId} ancestorDisabled={disabled} onNavigate={onNavigate} />)}</ul>}
  </li>;
}

export interface BreadcrumbItem { label: string; href?: string }
export interface BreadcrumbsProps { items: readonly BreadcrumbItem[]; label?: string }
export function Breadcrumbs({ items, label = '当前位置' }: BreadcrumbsProps) {
  return <nav className="rhine-breadcrumbs" aria-label={label}><ol>{items.map((item, index) => <li key={index}>
    {index > 0 && <span aria-hidden="true" className="rhine-breadcrumbs__separator">/</span>}
    {item.href ? <a href={item.href} aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</a> : <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</span>}
  </li>)}</ol></nav>;
}

export interface StepItem { id: string; label: string; description?: string }
export interface StepsProps {
  items: readonly StepItem[]; current: number; label?: string; error?: string;
  layout?: 'vertical' | 'inline';
  onStepChange?: (index: number) => void;
}
export function Steps({ items, current, label = '任务步骤', error, layout = 'vertical', onStepChange }: StepsProps) {
  const position = Math.max(0, Math.min(current, items.length));
  const list = useRef<HTMLOListElement>(null);
  const pending = useRef<{ id: string; trigger: HTMLButtonElement } | null>(null);
  const [, commitFocus] = useReducer((revision: number) => revision + 1, 0);
  useLayoutEffect(() => {
    const action = pending.current;
    pending.current = null;
    if (!action || items[position]?.id !== action.id || action.trigger.isConnected) return;
    const active = action.trigger.ownerDocument.activeElement;
    // A host-selected field/title takes priority over this standalone fallback.
    if (active && active !== action.trigger.ownerDocument.body && active !== action.trigger.ownerDocument.documentElement) return;
    const target = list.current?.children[position] as HTMLElement | undefined;
    target?.focus({ preventScroll: true });
    // A long step can exceed the viewport: reveal its identifying start, not its center.
    target?.querySelector<HTMLElement>('.rhine-steps__number')?.scrollIntoView?.({ block: 'center', inline: 'nearest' });
  });
  const inline = layout === 'inline';
  return <ol ref={list} className={inline ? 'rhine-steps rhine-steps--inline' : 'rhine-steps'} aria-label={label}>{items.map((item, index) => {
    const state = index < position ? 'complete' : index === position ? (error ? 'error' : 'current') : 'pending';
    const status = { complete: '已完成', current: '进行中', error: '需要修正', pending: '未开始' }[state];
    const badge = state === 'complete' ? '✓' : inline ? String(index + 1) : String(index + 1).padStart(2, '0');
    const content = inline
      ? <><span className="rhine-steps__number" aria-hidden="true">{badge}</span><span className="rhine-steps__text"><strong>{item.label}</strong><small className={state === 'error' ? 'rhine-steps__error' : 'rhine-sr-only'}>{status}{item.description ? ` · ${item.description}` : ''}{state === 'error' ? ` · ${error}` : ''}</small></span></>
      : <><span className="rhine-steps__number" aria-hidden="true">{badge}</span><span><strong>{item.label}</strong><small>{status}{item.description ? ` · ${item.description}` : ''}{state === 'error' ? ` · ${error}` : ''}</small></span></>;
    return <li key={item.id} data-state={state} aria-current={index === position ? 'step' : undefined} tabIndex={index === position ? -1 : undefined}>
      {onStepChange && index < position ? <button type="button" onClick={event => {
        const trigger = event.currentTarget;
        const hadFocus = trigger.ownerDocument.activeElement === trigger;
        onStepChange(index);
        // Schedule after the callback so flushSync cannot consume the intent early.
        if (hadFocus) { pending.current = { id: item.id, trigger }; commitFocus(); }
      }} aria-label={`返回${item.label}`}>{content}</button> : <div>{content}</div>}
    </li>;
  })}</ol>;
}
