import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Breadcrumbs, Button, Logo, type NavGroup } from '../components';
import { ThemeProvider, themes, useTheme, type ThemeName } from '../components/theme';
import { packageVersion } from './packageInfo';
import { galleryGroups, isKnownGallerySection, legacySections, menuCurrentId, sectionLabel } from './antd-overview';
import { chatFoundationPages, isChatFoundationComponent, type ChatFoundationComponentId } from './chat-foundation-navigation';
import { filterSidebarGroups, findGroupIdForSection, sidebarGroups, toNavGroups } from './sidebar-navigation';
import './shell.css';
import './theme-arknights.css';
import './theme-neo-brutalism.css';

export { galleryGroups };
export type GallerySection = typeof galleryGroups[number]['items'][number][0] | keyof typeof legacySections | ChatFoundationComponentId;
interface GalleryLocation { section: GallerySection; anchorId?: string }

const themeSwatchColor: Record<ThemeName, string> = {
  rhine: '#2f4f3e',
  neutral: '#525252',
  graphite: '#2a2f36',
  arknights: '#e5c100',
  'neo-brutalism': '#e86f2c',
};

function currentLocation(): GalleryLocation {
  const hash = window.location.hash.slice(1);
  // Accept old exhibit links while keeping new chapter/target fragments distinct.
  if (hash === 'anchor-a' || hash === 'anchor-b') return { section: 'anchor', anchorId: hash };
  const separator = hash.indexOf('::'), chapter = separator < 0 ? hash : hash.slice(0, separator);
  const known = isKnownGallerySection(chapter) || chatFoundationPages.some(page => page.id === chapter);
  let anchorId: string | undefined;
  if (known && separator >= 0) {
    try { anchorId = decodeURIComponent(hash.slice(separator + 2)) || undefined; } catch { /* Invalid target encoding cannot break the chapter. */ }
  }
  return { section: (known ? chapter : 'top') as GallerySection, anchorId };
}

export function filterGalleryNavigation(query: string): NavGroup[] {
  return toNavGroups(filterSidebarGroups(query));
}

interface GalleryShellProps {
  motion: string;
  onMotionChange: (value: string) => void;
  children: (section: GallerySection) => ReactNode;
}

function initialTheme(): ThemeName {
  let stored: string | null = null;
  try { stored = window.localStorage.getItem('rhine-preview-theme'); } catch { /* Storage is optional in the host. */ }
  const requested = new URLSearchParams(window.location.search).get('theme');
  return themes.find(item => item.name === requested)?.name
    ?? themes.find(item => item.name === stored)?.name ?? 'rhine';
}

export function GalleryShell(props: GalleryShellProps) {
  const [theme, setTheme] = useState(initialTheme);
  const [location, setLocation] = useState(currentLocation);
  const { section, anchorId } = location;
  useEffect(() => {
    const navigate = () => setLocation(currentLocation());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem('rhine-preview-theme', theme); } catch { /* Keep switching available without storage. */ }
  }, [theme]);
  return <ThemeProvider theme={section === 'editorial-layout' ? 'neutral' : theme} onThemeChange={next => {
    setTheme(next);
    const url = new URL(window.location.href);
    url.searchParams.delete('theme');
    window.history.replaceState(null, '', url);
  }} className="ds-shell" data-rhine-motion={props.motion}>
    <GalleryContent {...props} section={section} anchorId={anchorId} />
  </ThemeProvider>;
}

function GalleryContent({ motion, onMotionChange, children, section, anchorId }: GalleryShellProps & { section: GallerySection; anchorId?: string }) {
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const currentNavId = menuCurrentId(section);
  const activeGroupId = findGroupIdForSection(currentNavId);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(sidebarGroups.map(group => [group.id, group.defaultOpen || group.id === activeGroupId])),
  );

  useEffect(() => {
    if (activeGroupId) {
      setOpenGroups(prev => (prev[activeGroupId] ? prev : { ...prev, [activeGroupId]: true }));
    }
  }, [activeGroupId]);

  const filtered = filterSidebarGroups(query);
  const isSearching = query.trim().length > 0;
  const resultCount = filtered.reduce((count, group) => count + group.items.length, 0);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const label = sectionLabel(section);
  const themeLocked = section === 'editorial-layout';

  useEffect(() => {
    const navigate = () => { setMenuOpen(false); };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMenuOpen(true);
        requestAnimationFrame(() => search.current?.focus());
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);
  useEffect(() => {
    document.title = `${label} · 莱茵设计`;
    if (main.current) main.current.scrollTop = 0;
    if (!first.current) main.current?.focus({ preventScroll: true });
    first.current = false;
  }, [section, label]);
  useEffect(() => {
    if (!anchorId) return;
    const target = document.getElementById(anchorId);
    if (!target || !main.current?.contains(target)) return;
    target.scrollIntoView?.({ block: 'start', behavior: 'auto' });
    target.focus({ preventScroll: true });
  }, [section, anchorId]);
  useEffect(() => {
    const nav = document.getElementById('gallery-navigation');
    const current = nav?.querySelector<HTMLElement>('[aria-current=page]');
    if (!nav || !current || !nav.clientHeight) return;
    const bounds = nav.getBoundingClientRect(), item = current.getBoundingClientRect();
    if (item.top < bounds.top) nav.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) nav.scrollTop += item.bottom - bounds.bottom;
  }, [section, menuOpen]);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (theme !== 'arknights') return;
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [theme]);
  const utcOffset = -now.getTimezoneOffset() / 60;
  const readout = `LOCAL ${now.toLocaleTimeString('zh-CN', { hour12: false })} // UTC${utcOffset >= 0 ? '+' : ''}${utcOffset}`;

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (section === id) main.current?.focus({ preventScroll: true });
  };

  return <>
    <a className="ds-skip" href="#gallery-content" onClick={event => { event.preventDefault(); main.current?.focus(); }}>跳到内容</a>
    <div className="ak-hud" aria-hidden="true"><i /><i /><i /><i /></div>
    <aside className="ds-sidebar" data-open={menuOpen} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); event.currentTarget.querySelector<HTMLButtonElement>('.ds-menu-toggle')?.focus(); }
    }}>
      <div className="ds-sidebar-brand">
        <a href="#top" aria-label="Rhine Design · 设计总览">
          <Logo size={28} />
          <span>莱茵设计<small>RHINE DESIGN</small></span>
        </a>
        <Button className="ds-menu-toggle" variant="secondary" aria-expanded={menuOpen} aria-controls="gallery-directory" onClick={() => setMenuOpen(value => !value)}>目录</Button>
      </div>
      <div id="gallery-directory" className="ds-sidebar-directory">
        <div className="ds-directory-search" role="search" aria-label="目录筛选">
          <label className="ds-sr-only" htmlFor="gallery-search">搜索组件</label>
          <div className="ds-directory-search__input">
            <svg className="ds-directory-search__icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.75 10.75L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <input
              ref={search}
              id="gallery-search"
              type="search"
              placeholder="搜索组件或别名..."
              value={query}
              aria-controls="gallery-navigation"
              onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.nativeEvent.isComposing || event.keyCode === 229) return;
                if (event.key === 'Escape' && query) { event.preventDefault(); event.stopPropagation(); setQuery(''); }
                if (event.key === 'Enter') { event.preventDefault(); document.getElementById('gallery-navigation')?.querySelector<HTMLAnchorElement>('a[href]')?.click(); }
              }}
            />
            {query
              ? <button type="button" className="ds-directory-search__clear" aria-label="清空目录搜索" onClick={() => { setQuery(''); search.current?.focus(); }}>清空</button>
              : <kbd className="ds-directory-search__kbd" aria-hidden="true">⌘K</kbd>}
          </div>
          {query && <span role="status">{resultCount ? `${resultCount} 个目录项` : '没有匹配的组件'}</span>}
        </div>
        <nav id="gallery-navigation" className="rhine-side-nav ds-sidebar-nav" aria-label="组件目录">
          {filtered.map(group => {
            const collapsible = Boolean(group.label);
            const isOpen = !collapsible || isSearching || Boolean(openGroups[group.id]);
            const listId = `ds-nav-group-${group.id}`;
            return (
              <div className="rhine-side-nav__group ds-nav-group" data-tier={group.tier} key={group.id}>
                {collapsible && (
                  <button
                    type="button"
                    className="ds-nav-group-toggle"
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => setOpenGroups(prev => ({ ...prev, [group.id]: !isOpen }))}
                  >
                    <svg className="ds-nav-group-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M4.25 2.75L7.75 6L4.25 9.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="ds-nav-group-label">{group.label}</span>
                    <span className="ds-nav-group-count">{group.items.length}</span>
                  </button>
                )}
                {isOpen && (
                  <ul id={listId}>
                    {group.items.map(item => (
                      <li key={item.id}>
                        <div>
                          <a
                            href={item.href}
                            aria-current={currentNavId === item.id ? 'page' : undefined}
                            onClick={() => handleNavClick(item.id)}
                          >
                            <span className="rhine-side-nav__label">{item.label}</span>
                            {item.aliasHint && <span className="ds-nav-alias-hint">{item.aliasHint}</span>}
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>
      <div className="ds-sidebar-foot">
        <span className="ds-sidebar-version">v{packageVersion}</span>
        <span className="ak-readout">{readout}</span>
      </div>
    </aside>
    <main className="ds-workspace" id="gallery-content" ref={main} tabIndex={-1} aria-label={label}>
      <header className="ds-workspace-head">
        <Breadcrumbs label="展台位置" items={[{ label: '组件展台', href: '#top' }, ...(isChatFoundationComponent(section) ? [{ label: 'Chat 基石', href: '#chat-foundation' }] : []), { label }]} />
        <div className="ds-head-controls">
          <div
            className="ds-theme-dots"
            role="group"
            aria-label="快捷主题切换"
            data-disabled={themeLocked || undefined}
            title={themeLocked ? '此配方固定以中性主题为基础；可在内容区选择局部配色' : '快捷切换主题'}
          >
            {themes.map(item => (
              <button
                key={item.name}
                type="button"
                className="ds-theme-dot"
                disabled={themeLocked}
                aria-label={`切换到${item.label}`}
                title={item.label}
                aria-pressed={theme === item.name}
                onClick={() => setTheme(item.name)}
              >
                <span style={{ background: themeSwatchColor[item.name] }} />
              </button>
            ))}
          </div>
          <label className="ds-theme-select-wrap">
            <span className="ds-sr-only">界面主题</span>
            <select
              className="ds-theme-select"
              aria-label="界面主题"
              disabled={themeLocked}
              title={themeLocked ? '此配方固定以中性主题为基础；可在内容区选择局部配色' : undefined}
              value={theme}
              onChange={event => {
                const next = themes.find(item => item.name === event.target.value);
                if (next) setTheme(next.name);
              }}
            >
              {themes.map(item => <option key={item.name} value={item.name}>{item.label}</option>)}
            </select>
          </label>
          <div className="ds-motion-pill" role="radiogroup" aria-label="动效偏好">
            {([['system', '跟随系统'], ['reduced', '减少动态']] as const).map(([value, text]) => (
              <label key={value} className="ds-motion-pill__item" data-checked={motion === value || undefined}>
                <input
                  type="radio"
                  name="ds-gallery-motion"
                  value={value}
                  checked={motion === value}
                  onChange={() => onMotionChange(value)}
                />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </div>
      </header>
      <div className="ds-gallery ds-page" key={section}>
        {children(section)}
        <footer className="ds-footer">
          <span>Rhine Design · 通用设计组件</span>
          <span>演示数据，不执行业务操作。</span>
        </footer>
      </div>
    </main>
  </>;
}
