import { createRef, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button, Disclosure, IconButton, Logo, Progress, SegmentedControl, Select, SelectionCard, Surface, Tabs, TextField } from '../components';

describe('reusable design components', () => {
  it('keeps Surface native attributes and default spacing when opting out of table container padding', () => {
    const { rerender } = render(<Surface role="region" aria-label="表格" className="host-layout">内容</Surface>);
    const surface = screen.getByRole('region', { name: '表格' });
    expect(surface).toHaveClass('rhine-surface', 'host-layout');
    expect(surface).not.toHaveClass('rhine-surface--padding-none');
    rerender(<Surface role="region" aria-label="表格" className="host-layout" padding="none">内容</Surface>);
    expect(surface).toHaveClass('rhine-surface--padding-none', 'host-layout');
    expect(surface).not.toHaveAttribute('padding');
    rerender(<Surface role="region" aria-label="表格" padding="default">内容</Surface>);
    expect(surface).not.toHaveClass('rhine-surface--padding-none');
  });
  it('uses the independent library identity and accepts a host wordmark', () => {
    const { rerender } = render(<Logo variant="lockup" />);
    expect(screen.getByRole('img', { name: 'Rhine Design' })).toHaveTextContent('Rhine Design');
    rerender(<Logo variant="lockup" wordmark="Studio" />);
    expect(screen.getByRole('img', { name: 'Studio' })).toHaveTextContent('Studio');
    rerender(<Logo variant="lockup" wordmark="Studio" label="Studio home" decorative />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
  it('associates native selects with unique labels, hints, errors and caller descriptions', () => {
    render(<><span id="context">当前工作区</span><Select label="页面" hint="请选择" error="页面不可用" aria-describedby="context"><option>用量</option></Select><Select label="场景" disabled><option>正常</option></Select></>);
    const page = screen.getByRole('combobox', {name:'页面'});
    const scene = screen.getByRole('combobox', {name:'场景'});
    expect(page.id).not.toBe(scene.id);
    expect(page).toHaveAttribute('aria-invalid','true');
    expect(page).toHaveAccessibleDescription('当前工作区 请选择 页面不可用');
    expect(scene).toBeDisabled();
    expect(screen.getAllByRole('combobox')).toHaveLength(2);
  });
  it('keeps the selected value controlled by the caller', () => {
    function Demo() {
      const [value,setValue] = useState('a');
      return <Select label="页面" value={value} onChange={event=>setValue(event.target.value)}><option value="a">同步</option><option value="b">用量</option></Select>;
    }
    render(<Demo />);
    const select=screen.getByRole('combobox');
    fireEvent.change(select,{target:{value:'b'}});
    expect(select).toHaveValue('b');
  });
  it('retains focus while busy and blocks repeat submission', () => {
    const submit = vi.fn();
    const { rerender } = render(<Button onClick={submit}>保存</Button>);
    const button = screen.getByRole('button'); button.focus(); fireEvent.click(button);
    rerender(<Button busy busyLabel="保存中" onClick={submit}>保存</Button>);
    fireEvent.click(button);
    expect(submit).toHaveBeenCalledTimes(1);
    expect(button).toHaveFocus(); expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).not.toBeDisabled();
  });
  it('keeps disabled actions unavailable', () => {
    const action = vi.fn(); render(<Button disabled onClick={action}>删除</Button>);
    fireEvent.click(screen.getByRole('button')); expect(action).not.toHaveBeenCalled();
  });
  it('uses non-submit buttons by default inside forms', () => {
    render(<form><Button>动作</Button></form>); expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
  it('tabs skip disabled entries, wrap, and preserve mounted input state', () => {
    function Demo() {
      const [value,setValue] = useState('a');
      return <Tabs label="切换" value={value} onValueChange={setValue} items={[
        {value:'a',label:'甲',content:<input aria-label="草稿" defaultValue=""/>},
        {value:'b',label:'乙',disabled:true,content:null},
        {value:'c',label:'丙',content:'第三页'},
      ]}/>;
    }
    render(<Demo/>); fireEvent.change(screen.getByLabelText('草稿'),{target:{value:'保留草稿'}});
    const first=screen.getByRole('tab',{name:'甲'}); first.focus(); fireEvent.keyDown(first,{key:'ArrowRight'});
    const last=screen.getByRole('tab',{name:'丙'}); expect(last).toHaveFocus(); expect(last).toHaveAttribute('aria-selected','true');
    fireEvent.keyDown(last,{key:'ArrowRight'}); expect(first).toHaveFocus();
    expect(screen.getByLabelText('草稿')).toHaveValue('保留草稿');
    fireEvent.keyDown(first,{key:'End'}); expect(last).toHaveFocus();
    fireEvent.keyDown(last,{key:'Home'}); expect(first).toHaveFocus();
  });
  it('assigns unique ARIA associations to multiple tab groups', () => {
    render(<>{['one','two'].map(label=><Tabs key={label} label={label} value="a" onValueChange={()=>{}} items={[{value:'a',label,content:label}]}/>)}</>);
    const tabs=screen.getAllByRole('tab'); expect(tabs[0].id).not.toBe(tabs[1].id);
    for(const tab of tabs) expect(document.getElementById(tab.getAttribute('aria-controls')!)).toHaveAttribute('aria-labelledby',tab.id);
  });
  it('keeps tab names stable while associating independent descriptions and status', () => {
    const { rerender } = render(<Tabs label="连接" value="a" onValueChange={()=>{}} items={[
      {value:'a',label:'甲',description:'账号一',status:<span>同步中</span>,content:'甲内容'},
      {value:'b',label:'乙',description:'账号二',status:<span>已停止</span>,content:'乙内容'},
    ]}/>);
    const first=screen.getByRole('tab',{name:'甲'}); first.focus();
    expect(first).toHaveAccessibleDescription('账号一 同步中');
    expect(screen.getByRole('tab',{name:'乙'})).toHaveAccessibleDescription('账号二 已停止');
    rerender(<Tabs label="连接" value="a" onValueChange={()=>{}} items={[
      {value:'a',label:'甲',description:'账号三',status:<span>已停止</span>,content:'甲内容'},
      {value:'b',label:'乙',content:'乙内容'},
    ]}/>);
    expect(first).toHaveFocus(); expect(first).toHaveAccessibleDescription('账号三 已停止');
    expect(screen.getByRole('tab',{name:'乙'})).not.toHaveAttribute('aria-describedby');
  });
  it('keeps separate segmented controls in independent native radio groups', () => {
    render(<>{['a','b'].map(label=><SegmentedControl key={label} label={label} value="one" onValueChange={()=>{}} items={[{value:'one',label:'一'},{value:'two',label:'二'}]}/>)}</>);
    const radios=screen.getAllByRole('radio'); expect(radios[0].getAttribute('name')).not.toBe(radios[2].getAttribute('name'));
  });
  it('allows controlled selection to be cancelled', () => {
    function Demo(){const [value,setValue]=useState(false);return <SelectionCard label="选择项" selected={value} onSelectedChange={setValue}>详情</SelectionCard>}
    render(<Demo/>); const input=screen.getByRole('checkbox'); fireEvent.click(input); expect(input).toBeChecked();fireEvent.click(input);expect(input).not.toBeChecked();
  });
  it('associates input hints and errors with the actual field', () => {
    render(<TextField label="名称" hint="必填" error="请填写名称" aria-describedby="external" />);
    const input=screen.getByLabelText('名称'); expect(input).toHaveAttribute('aria-invalid','true');
    const ids=input.getAttribute('aria-describedby')!.split(' '); expect(ids).toContain('external');
    expect(ids.slice(1).map(id=>document.getElementById(id)?.textContent)).toEqual(['必填','请填写名称']);
  });
  it('supports TextField labelAction, suffix, code variant and ref while preserving default DOM', () => {
    const ref = createRef<HTMLInputElement>();
    const onHelp = vi.fn();
    const onToggle = vi.fn();
    const { container, rerender } = render(<TextField ref={ref} label="邮箱" />);
    expect(container.querySelector('.rhine-field > label')).not.toBeNull();
    expect(container.querySelector('.rhine-field > input')).toBe(ref.current);
    expect(container.querySelector('.rhine-field__heading')).toBeNull();
    expect(container.querySelector('.rhine-field__control')).toBeNull();

    rerender(<TextField ref={ref} label="密码" type="password"
      labelAction={<Button variant="quiet" onClick={onHelp}>忘记密码？</Button>}
      suffix={<IconButton icon="show" label="显示密码" onClick={onToggle} />} />);
    const password = screen.getByLabelText('密码');
    expect(password).toBe(ref.current);
    const help = screen.getByRole('button', { name: '忘记密码？' });
    expect(help.closest('label')).toBeNull();
    fireEvent.click(help); expect(onHelp).toHaveBeenCalledTimes(1);
    const toggle = screen.getByRole('button', { name: '显示密码' });
    fireEvent.click(toggle); expect(onToggle).toHaveBeenCalledTimes(1);

    rerender(<TextField label="验证码" variant="code" inputMode="numeric" />);
    const code = screen.getByLabelText('验证码');
    expect(code).toHaveClass('rhine-field__input--code');
    expect(code).not.toHaveAttribute('variant');
  });
  it('does not invent a percentage for unknown progress and clamps known values', () => {
    const {rerender}=render(<Progress label="进度" value={null}/>);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
    rerender(<Progress label="进度" value={150}/>);expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow','100');
    rerender(<Progress label="进度" value={NaN}/>);expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
  });
  it('disclosure works without animation support and closes keyboard content', () => {
    render(<Disclosure title="详细信息"><button>内部按钮</button></Disclosure>);
    const summary=screen.getByText('详细信息');const details=summary.closest('details')!;
    expect(details.open).toBe(false);fireEvent.click(summary);expect(details.open).toBe(true);
    fireEvent.click(summary);expect(details.open).toBe(false);expect(screen.getByText('内部按钮')).not.toBeVisible();
  });
  it.each([['200ms', 200], ['.2s', 200], ['0ms', 0], ['0s', 0]])('disclosure respects CSS duration %s after production normalization', (cssDuration, milliseconds) => {
    render(<Disclosure title="动画时长">内容</Disclosure>);
    const summary = screen.getByText('动画时长');
    const details = summary.closest('details')!;
    details.style.setProperty('--rhine-duration-notice', cssDuration);
    const animate = vi.fn(() => ({ cancel: vi.fn(), onfinish: null } as unknown as Animation));
    details.animate = animate;
    fireEvent.click(summary);
    if (milliseconds === 0) {
      expect(animate).not.toHaveBeenCalled();
      expect(details.open).toBe(true);
      fireEvent.click(summary);
      expect(details.open).toBe(false);
    } else {
      expect(animate).toHaveBeenCalledWith(expect.any(Array), expect.objectContaining({ duration: milliseconds }));
    }
  });
});

it('hides only the Select label visually and retains descriptions and native behavior', () => {
  const change = vi.fn();
  const { rerender } = render(<Select label="平台" labelVisibility="hidden" hint="范围" error="读取失败" onChange={change}><option value="a">甲</option><option value="b">乙</option></Select>);
  const select = screen.getByRole('combobox', {name:'平台'});
  expect(document.querySelector(`label[for="${select.id}"]`)).toHaveClass('rhine-sr-only');
  expect(select).toHaveAccessibleDescription('范围 读取失败');
  expect(select).not.toHaveAttribute('labelVisibility');
  fireEvent.change(select, {target:{value:'b'}});
  expect(change).toHaveBeenCalledTimes(1);
  rerender(<Select label="平台"><option>甲</option></Select>);
  expect(document.querySelector(`label[for="${select.id}"]`)).not.toHaveClass('rhine-sr-only');
});
