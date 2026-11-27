import { useEffect, useId, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ComponentPropsWithRef, type HTMLAttributes, type ReactNode } from 'react';

export type Tone = 'neutral' | 'success' | 'warning' | 'error';
const classes = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  size?: 'standard' | 'large';
  contentAlign?: 'center' | 'between';
  busy?: boolean;
  busyLabel?: string;
}
export function Button({ variant = 'primary', size = 'standard', contentAlign = 'center', busy = false, busyLabel = '处理中', disabled, className, children, onClick, type = 'button', ...props }: ButtonProps) {
  return <button {...props} type={type} disabled={disabled} aria-disabled={busy || disabled || props['aria-disabled'] || undefined}
    aria-busy={busy || undefined} className={classes('rhine-button', `rhine-button--${variant}`, size === 'large' && 'rhine-button--large', contentAlign === 'between' && 'rhine-button--between', className)}
    onClick={event => { if (busy || props['aria-disabled'] === true || props['aria-disabled'] === 'true') { event.preventDefault(); return; } onClick?.(event); }}>
    <span className={busy ? 'rhine-button__ghost' : undefined}>{children}</span>
    {busy && <span className="rhine-button__busy"><span className="rhine-spinner" aria-hidden="true" /><span className="rhine-sr-only">{busyLabel}</span></span>}
  </button>;
}
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`rhine-badge rhine-tone-${tone}`}>{children}</span>;
}
export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'default' | 'none';
}
export function Surface({ className, padding = 'default', ...props }: SurfaceProps) {
  return <div {...props} className={classes('rhine-surface', padding === 'none' && 'rhine-surface--padding-none', className)} />;
}
export function SelectionCard({ label, selected, onSelectedChange, disabled = false, showIndicator = true, children }: {
  label: string; selected: boolean; onSelectedChange: (value: boolean) => void; disabled?: boolean; showIndicator?: boolean; children: ReactNode;
}) {
  return <label className="rhine-selection" data-selected={selected} data-disabled={disabled}>
    <span className="rhine-selection__heading"><strong>{label}</strong><input className={showIndicator ? undefined : 'rhine-sr-only'} type="checkbox" aria-label={label} checked={selected} disabled={disabled} onChange={event => onSelectedChange(event.target.checked)} /></span>
    <span className="rhine-selection__content">{children}</span>
  </label>;
}
export interface TextFieldProps extends ComponentPropsWithRef<'input'> {
  label: string;
  labelVisibility?: 'visible' | 'hidden';
  /** Independent inline action or status aligned on the label row, kept outside <label>. */
  labelAction?: ReactNode;
  /** Optional trailing control rendered inside the input boundary (e.g. password visibility IconButton). */
  suffix?: ReactNode;
  /** 'code' applies wide-tracked monospace formatting for single native verification-code inputs. */
  variant?: 'default' | 'code';
  hint?: string;
  error?: string;
}
export function TextField({ label, labelVisibility = 'visible', labelAction, suffix, variant = 'default', hint, error, id: providedId, className, ...props }: TextFieldProps) {
  const generatedId = useId();
  const id = providedId || generatedId;
  if (!label.trim()) throw new Error('TextField requires a non-empty label.');
  const describedBy = [props['aria-describedby'], hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  const hasLabelAction = labelVisibility !== 'hidden' && labelAction != null && labelAction !== false;
  const hasSuffix = suffix != null && suffix !== false;
  const input = <input {...props} className={variant === 'code' ? 'rhine-field__input--code' : undefined} aria-label={props['aria-label']?.trim() || undefined} aria-labelledby={props['aria-labelledby']?.trim() || undefined} id={id} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy || undefined} />;
  return <div className={classes('rhine-field', className)}>
    {hasLabelAction ? <div className="rhine-field__heading">
      <label htmlFor={id}>{label}</label>
      <div className="rhine-field__label-action">{labelAction}</div>
    </div> : <label htmlFor={id} className={labelVisibility === 'hidden' ? 'rhine-sr-only' : undefined}>{label}</label>}
    {hasSuffix ? <div className="rhine-field__control">{input}<span className="rhine-field__suffix">{suffix}</span></div> : input}
    {hint && <span id={`${id}-hint`} className="rhine-field__hint">{hint}</span>}
    {error && <span id={`${id}-error`} className="rhine-field__error" role="alert">{error}</span>}
  </div>;
}
export interface Choice { value: string; label: string; disabled?: boolean }
export interface TabItem extends Choice { content: ReactNode; description?: string; status?: ReactNode }
export interface TabsProps {
  label: string; items: TabItem[]; value: string; onValueChange: (value: string) => void;
  layout?: 'content' | 'fill';
  /** Stretch the tab bar without changing content-sized options. Defaults to false; fill already stretches. */
  fullWidth?: boolean;
  /** Header actions live outside the tablist and share its full-width divider. */
  actions?: ReactNode;
  className?: string;
}
export function Tabs({ label, items, value, onValueChange, layout = 'content', fullWidth = false, actions, className }: TabsProps) {
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const hasActions = actions != null && actions !== false;
  const selectedEntry = items.findIndex(item => item.value === value && !item.disabled);
  const entry = selectedEntry < 0 ? items.findIndex(item => !item.disabled) : selectedEntry;
  const tablist = <div role="tablist" aria-label={label} className={classes('rhine-tabs__list', `rhine-tabs__list--${layout}`, fullWidth && 'rhine-tabs__list--full-width', items.some(item => item.description || item.status) && 'rhine-tabs__list--detailed')} onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const available = items.map((item, index) => ({ ...item, index })).filter(item => !item.disabled);
      if (!available.length) return;
      event.preventDefault();
      const current = available.findIndex(item => buttons.current[item.index] === event.target);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + available.length) % available.length;
      onValueChange(available[next].value); buttons.current[available[next].index]?.focus();
    }}>
      {items.map((item, index) => <button key={item.value} ref={node => { buttons.current[index] = node; }}
        type="button" role="tab" disabled={item.disabled} id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
        aria-label={item.label} aria-describedby={[item.description && `${id}-description-${index}`, item.status && `${id}-status-${index}`].filter(Boolean).join(' ') || undefined}
        aria-selected={value === item.value} tabIndex={index === entry ? 0 : -1} onClick={() => onValueChange(item.value)}>
        {item.description || item.status ? <><span className="rhine-tabs__title">{item.label}{item.status && <span id={`${id}-status-${index}`} className="rhine-tabs__status">{item.status}</span>}</span>
          {item.description && <span id={`${id}-description-${index}`} className="rhine-tabs__description">{item.description}</span>}</> : item.label}
      </button>)}
    </div>;
  return <div className={classes('rhine-tabs', hasActions && 'rhine-tabs--actions', className)}>
    {hasActions ? <div className="rhine-tabs__header">{tablist}<div role="group" aria-label={`${label}操作`} className="rhine-tabs__actions">{actions}</div></div> : tablist}
    {items.map((item, index) => <div key={item.value} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`}
      hidden={value !== item.value} tabIndex={0} className="rhine-tabs__panel">{item.content}</div>)}
  </div>;
}
export function SegmentedControl({ label, items, value, onValueChange, fullWidth = false, size = 'default' }: { label: string; items: Choice[]; value: string; onValueChange: (value: string) => void; fullWidth?: boolean; size?: 'default' | 'compact' | 'control' }) {
  const name = useId();
  return <fieldset className={classes('rhine-segmented', fullWidth && 'rhine-segmented--full-width', size !== 'default' && 'rhine-segmented--compact', size === 'control' && 'rhine-segmented--control')}><legend className="rhine-sr-only">{label}</legend>
    {items.map(item => <label key={item.value} className="rhine-segmented__option">
      <input type="radio" name={name} value={item.value} checked={value === item.value} disabled={item.disabled} onChange={() => onValueChange(item.value)} />
      <span>{item.label}</span>
    </label>)}
  </fieldset>;
}
export function Notice({ tone = 'neutral', title, children, action }: { tone?: Tone; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className={`rhine-notice rhine-tone-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
    <div><strong>{title}</strong>{children && <div className="rhine-notice__body">{children}</div>}</div>{action}
  </div>;
}
export function Progress({ label, value, valueText }: { label: string; value: number | null; valueText?: string }) {
  const determinate = value !== null && Number.isFinite(value);
  const amount = determinate ? Math.max(0, Math.min(100, value)) : null;
  return <div className="rhine-progress">
    <div className="rhine-progress__label"><span>{label}</span><strong>{valueText ?? (amount === null ? '处理中' : `${amount}%`)}</strong></div>
    <div className="rhine-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100}
      aria-valuenow={amount ?? undefined} aria-valuetext={valueText ?? (amount === null ? '进度未知' : `${amount}%`)} data-indeterminate={amount === null}>
      <span style={amount === null ? undefined : { transform: `scaleX(${amount / 100})` }} />
    </div>
  </div>;
}
export function Skeleton({ label = '正在加载', lines = 3 }: { label?: string; lines?: number }) {
  return <div className="rhine-skeleton" role="status"><span className="rhine-sr-only">{label}</span>
    {Array.from({ length: Math.max(1, Math.min(8, Math.floor(lines) || 1)) }, (_, index) => <span aria-hidden="true" key={index} />)}
  </div>;
}
export interface DisclosureProps {
  title: string;
  children: ReactNode;
  /** Display-only summary. Include meaningful counts/status in ariaLabel (or title). */
  readonly summary?: ReactNode;
  ariaLabel?: string;
  defaultOpen?: boolean;
  open?: boolean;
  /** Requests a change; controlled visibility follows the accepted open prop. */
  onOpenChange?: (open: boolean) => void;
  /** Mount on the first accepted open, then retain content state. Defaults to eager. */
  lazyMount?: boolean;
}
export function Disclosure({ title, summary, children, defaultOpen = false, open: controlledOpen, onOpenChange, lazyMount = false, ariaLabel }: DisclosureProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const expanded = controlledOpen ?? internalOpen;
  const [hasOpened, setHasOpened] = useState(expanded);
  // Layout effects own native open after initialization so an exit can stay painted.
  const initialOpen = useRef(expanded);
  const node = useRef<HTMLDetailsElement>(null);
  const summaryNode = useRef<HTMLElement>(null);
  const contentNode = useRef<HTMLDivElement>(null);
  const contentFocus = useRef<Element | null>(null);
  const animation = useRef<Animation | null>(null);
  const intent = useRef(expanded);

  function settle() {
    const current = animation.current;
    animation.current = null;
    current?.cancel();
    if (node.current) node.current.open = intent.current;
  }
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const settleReduced = () => {
      if (!animation.current || !node.current) return;
      if (media?.matches || parseFloat(getComputedStyle(node.current).getPropertyValue('--rhine-duration-notice')) === 0) settle();
    };
    media?.addEventListener('change', settleReduced);
    // A host can change motion tokens without rerendering this component.
    const observer = new MutationObserver(settleReduced);
    for (let ancestor: Element | null = node.current; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['style', 'class', 'data-rhine-motion', 'data-rhine-theme'] });
    }
    return () => { settle(); observer.disconnect(); media?.removeEventListener('change', settleReduced); };
  }, []);
  useLayoutEffect(() => {
    const el = node.current, content = contentNode.current, trigger = summaryNode.current;
    if (!el || !content || !trigger) return;
    if (expanded) setHasOpened(true);
    if (intent.current === expanded) return;
    const from = el.getBoundingClientRect().height;
    const previous = animation.current;
    animation.current = null;
    previous?.cancel();
    intent.current = expanded;
    if (!expanded) {
      const active = document.activeElement;
      const removedFocus = active === document.body && contentFocus.current && !contentFocus.current.isConnected;
      if (content.contains(active) || removedFocus) trigger.focus();
      contentFocus.current = null;
    }
    // Keep closing content painted for the height animation, while removing its actions.
    content.toggleAttribute('inert', !expanded);
    el.open = true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !el.animate) { el.open = expanded; return; }
    const style = getComputedStyle(el);
    // Production CSS may normalize 200ms to .2s; Web Animations always takes milliseconds.
    const durationValue = style.getPropertyValue('--rhine-duration-notice').trim();
    const parsedDuration = parseFloat(durationValue);
    const duration = Number.isFinite(parsedDuration) ? parsedDuration * (durationValue.endsWith('s') && !durationValue.endsWith('ms') ? 1000 : 1) : 200;
    if (duration === 0) { el.open = expanded; return; }
    const to = expanded ? el.getBoundingClientRect().height : trigger.getBoundingClientRect().height + (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    const next = el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration, easing: style.getPropertyValue(expanded ? '--rhine-ease-standard' : '--rhine-ease-exit').trim() || 'ease' });
    animation.current = next;
    next.onfinish = () => {
      if (animation.current !== next) return;
      animation.current = null;
      el.open = expanded;
    };
  }, [expanded]);
  useLayoutEffect(() => {
    if (animation.current && node.current && parseFloat(getComputedStyle(node.current).getPropertyValue('--rhine-duration-notice')) === 0) settle();
  });
  return <details ref={node} open={initialOpen.current} data-expanded={expanded} className="rhine-disclosure">
    <summary ref={summaryNode} aria-label={ariaLabel?.trim() || title} aria-expanded={expanded} onClick={event => {
      event.preventDefault();
      const next = !expanded;
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    }}>{summary !== undefined ? <span className="rhine-disclosure__summary" inert aria-hidden="true">{summary}</span> : title}<span className="rhine-disclosure__indicator" aria-hidden="true">+</span></summary>
    <div ref={contentNode} className="rhine-disclosure__content" inert={!initialOpen.current}
      onFocusCapture={event => { contentFocus.current = event.target; }}
      onBlurCapture={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) contentFocus.current = null; }}>
      {(!lazyMount || hasOpened || expanded) && children}
    </div>
  </details>;
}
export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="rhine-empty"><strong>{title}</strong><p>{description}</p>{action}</div>;
}
