import { useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GalleryShell } from '../preview/GalleryShell';
import { themes } from '@linhey/rhine-design/theme';

function Demo() {
  const [motion, setMotion] = useState('system');
  return <GalleryShell motion={motion} onMotionChange={setMotion}>{section => <h1>{section}</h1>}</GalleryShell>;
}
function navigate(hash: string) {
  act(() => {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}
afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState(null, '', '/');
  window.localStorage.clear();
});

describe('gallery theme integration', () => {
  it('uses public metadata, prioritizes URL theme and persists choices without losing the chapter', () => {
    window.localStorage.setItem('rhine-preview-theme', 'rhine');
    window.history.replaceState(null, '', '/?theme=arknights&other=keep#forms');
    render(<Demo />);
    const picker = screen.getByRole('combobox', { name: '界面主题' });
    expect(picker).toHaveValue('arknights');
    expect(screen.getAllByRole('option').map(option => option.textContent)).toEqual(themes.map(item => item.label));
    const main = screen.getByRole('main');
    main.scrollTop = 120;
    fireEvent.change(picker, { target: { value: 'neo-brutalism' } });
    expect(main.closest('.rhine-theme')).toHaveAttribute('data-rhine-theme', 'neo-brutalism');
    expect(main.scrollTop).toBe(120);
    expect(screen.getByRole('heading')).toHaveTextContent('forms');
    expect(window.localStorage.getItem('rhine-preview-theme')).toBe('neo-brutalism');
    expect(window.location.search).toBe('?other=keep');
    expect(window.location.hash).toBe('#forms');
  });

  it('restores a stored theme when the URL is invalid and falls back for unknown stored values', () => {
    window.localStorage.setItem('rhine-preview-theme', 'neo-brutalism');
    window.history.replaceState(null, '', '/?theme=unknown');
    const { unmount } = render(<Demo />);
    expect(screen.getByRole('combobox', { name: '界面主题' })).toHaveValue('neo-brutalism');
    unmount();
    window.localStorage.setItem('rhine-preview-theme', 'unknown');
    render(<Demo />);
    expect(screen.getByRole('combobox', { name: '界面主题' })).toHaveValue('rhine');
  });

  it('still switches when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage disabled'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage disabled'); });
    render(<Demo />);
    const picker = screen.getByRole('combobox', { name: '界面主题' });
    fireEvent.change(picker, { target: { value: 'arknights' } });
    expect(picker).toHaveValue('arknights');
    expect(screen.getByRole('main').closest('.rhine-theme')).toHaveAttribute('data-rhine-theme', 'arknights');
  });
});

describe('gallery chapter navigation', () => {
  it('opens deep links and follows history changes with one chapter and a current link', () => {
    window.history.replaceState(null, '', '#typography');
    render(<Demo />);
    expect(screen.getByRole('heading')).toHaveTextContent('typography');
    expect(screen.getByRole('link', {name:'Typography 排版'})).toHaveAttribute('aria-current', 'page');
    navigate('#motion');
    expect(screen.getAllByRole('heading')).toHaveLength(1);
    expect(screen.getByRole('heading')).toHaveTextContent('motion');
    expect(screen.getByRole('main')).toHaveFocus();
    navigate('#typography');
    expect(screen.getByRole('heading')).toHaveTextContent('typography');
    navigate('#unknown');
    expect(screen.getByRole('heading')).toHaveTextContent('top');
  });
  it('keeps motion preferences while closing navigation on chapter changes', () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole('radio', {name:'减少动态'}));
    fireEvent.click(screen.getByRole('button', {name:'目录'}));
    expect(screen.getByRole('button', {name:'目录'})).toHaveAttribute('aria-expanded','true');
    navigate('#startup');
    expect(screen.getByRole('button', {name:'目录'})).toHaveAttribute('aria-expanded','false');
    expect(screen.getByRole('main').closest('.rhine-theme')).toHaveAttribute('data-rhine-motion','reduced');
  });
  it('closes the compact directory with Escape and returns focus to its trigger', () => {
    render(<Demo />);
    const trigger = screen.getByRole('button', {name:'目录'});
    fireEvent.click(trigger);
    const link = screen.getByRole('link', {name:'Typography 排版'});
    link.focus();
    fireEvent.keyDown(link, {key:'Escape'});
    expect(trigger).toHaveAttribute('aria-expanded','false');
    expect(trigger).toHaveFocus();
  });
});

describe('directory search', () => {
  it('matches Chinese, English and categories without changing chapter or preferences', () => {
    window.history.replaceState(null, '', '#forms'); render(<Demo />);
    const search = screen.getByRole('searchbox', { name:'搜索组件' });
    fireEvent.change(search, { target:{ value:'calendar' } });
    const nav = screen.getByRole('navigation', { name:'组件目录' });
    expect(within(nav).getAllByRole('link')).toHaveLength(1);
    expect(within(nav).getByRole('link', { name:'Calendar 日历' })).toBeInTheDocument();
    expect(screen.getByRole('heading')).toHaveTextContent('forms');
    fireEvent.change(search, { target:{ value:'日历' } }); expect(within(nav).getAllByRole('link')).toHaveLength(1);
    fireEvent.change(search, { target:{ value:'数据录入' } }); expect(within(nav).getByRole('link', { name:'Input 输入框' })).toBeInTheDocument();
  });
  it('clears no-results search before a second Escape closes the compact menu', () => {
    render(<Demo />); const toggle = screen.getByRole('button', { name:'目录' }); fireEvent.click(toggle);
    const search = screen.getByRole('searchbox', { name:'搜索组件' });
    fireEvent.change(search, { target:{ value:'not-a-component-xyz' } }); expect(screen.getByRole('status')).toHaveTextContent('没有匹配的组件');
    fireEvent.keyDown(search, { key:'Escape' }); expect(search).toHaveValue(''); expect(toggle).toHaveAttribute('aria-expanded','true');
    fireEvent.keyDown(search, { key:'Escape' }); expect(toggle).toHaveAttribute('aria-expanded','false'); expect(toggle).toHaveFocus();
  });
  it('restores a complete directory and search focus through the clear button', () => {
    render(<Demo />); const search = screen.getByRole('searchbox', { name:'搜索组件' });
    fireEvent.change(search, { target:{ value:'日历' } }); fireEvent.click(screen.getByRole('button', { name:'清空目录搜索' }));
    expect(search).toHaveValue(''); expect(search).toHaveFocus();
    expect(within(screen.getByRole('navigation', { name:'组件目录' })).getAllByRole('link').length).toBeGreaterThan(15);
  });
  it('excludes Chat 基石 from sidebar, collapses secondary groups by default, and resolves aliases', () => {
    render(<Demo />);
    expect(screen.queryByRole('link', { name:'Chat 基石' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name:'ChatShell' })).not.toBeInTheDocument();

    const recipeToggle = screen.getByRole('button', { name:/04 · 配方 · 设置工作台/ });
    expect(recipeToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(recipeToggle);
    expect(recipeToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name:'设置导航弹窗' })).toBeInTheDocument();

    const search = screen.getByRole('searchbox', { name:'搜索组件' });
    fireEvent.change(search, { target:{ value:'Dropdown' } });
    expect(screen.getByRole('link', { name:/Menu 导航菜单/ })).toBeInTheDocument();
    expect(screen.getByText('替代 Dropdown')).toBeInTheDocument();
  });
});
