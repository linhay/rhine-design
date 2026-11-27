import { useEffect, useRef, useState } from 'react';
import { Button, Checkbox, IconButton, Inline, Logo, Notice, OrbitBackdrop, Select, Stack, Steps, Surface, Text, TextField } from '../components';
import { ThemeProvider, themes, type ThemeName } from '../components/theme';
import { ListFilterBarGallery } from './ListFilterBarGallery';

export function OrbitEntryExample({ reduced = false, appearance = 'theme' }: { reduced?: boolean; appearance?: 'theme' | 'original' }) {
  return <div className="ds-orbit-entry-container"><div className="ds-orbit-entry">
    <OrbitBackdrop className="ds-orbit-entry-background" appearance={appearance} composition="corner" controls={false} framed={false} reducedMotion={reduced} aria-hidden="true" />
    <Stack gap={4} className="ds-orbit-entry-intro"><Text variant="overline">RHINE STUDIO</Text><Text as="h3" variant="title">从这里，继续创造。</Text><Text>让内容拥有清晰的阅读空间。</Text></Stack>
    <Surface className="ds-orbit-entry-form"><Stack gap={4}><Text as="h3" variant="heading">欢迎回来</Text><TextField label="示例昵称" placeholder="输入你的昵称" /><Button>进入工作空间</Button></Stack></Surface>
  </div></div>;
}

const loginSteps = [{ id: 'email', label: '输入邮箱' }, { id: 'code', label: '输入 6 位验证码' }];
const registerSteps = [{ id: 'info', label: '填写信息' }, { id: 'mail', label: '查收邮件' }, { id: 'password', label: '链接设密' }];

export function EditorialEntryExample({ reduced = false, appearance = 'theme' }: { reduced?: boolean; appearance?: 'theme' | 'original' }) {
  const [view, setView] = useState<'login' | 'register'>('login');
  const [method, setMethod] = useState<'code' | 'password'>('code');
  const [codeSent, setCodeSent] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [registered, setRegistered] = useState(false);
  const [notice, setNotice] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs: readonly { value: 'login' | 'register'; label: string }[] = [
    { value: 'login', label: '登录' },
    { value: 'register', label: '注册' },
  ];
  const switchView = (next: 'login' | 'register') => {
    setView(next);
    setNotice('');
  };
  return <div className="ds-editorial-entry-container"><div className="ds-editorial-entry">
    <section className="ds-editorial-entry__stage" aria-label="品牌艺术区">
      <OrbitBackdrop className="ds-editorial-entry__art" appearance={appearance} composition="full" controls={false} framed={false} reducedMotion={reduced}>
        <div className="ds-editorial-entry__stage-inner">
          <Logo variant="lockup" wordmark="Rhine Studio" size={32} />
          <div className="ds-editorial-entry__caption">
            <Text as="h3" variant="title">安静的工作空间</Text>
            <Text tone="muted">全幅艺术舞台配合顶锚表单区，步骤与页签切换不跳动。</Text>
          </div>
        </div>
      </OrbitBackdrop>
    </section>
    <section className="ds-editorial-entry__studio" aria-label="示例入口表单">
      <div className="ds-editorial-entry__compact-brand"><Logo variant="lockup" wordmark="Rhine Studio" size={28} /></div>
      <div className="ds-editorial-entry__body">
        <div className="ds-editorial-entry__shell">
          <div className="ds-editorial-entry__peer-slot">
            <div className="ds-editorial-entry__tabs" role="tablist" aria-label="示例入口模式" onKeyDown={event => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const current = tabs.findIndex(item => item.value === view);
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
              switchView(tabs[next].value);
              tabRefs.current[next]?.focus();
            }}>
              {tabs.map((item, index) => <button key={item.value} ref={node => { tabRefs.current[index] = node; }} type="button" role="tab" aria-selected={view === item.value} tabIndex={view === item.value ? 0 : -1} onClick={() => switchView(item.value)}>{item.label}</button>)}
            </div>
          </div>
          <div className="ds-editorial-entry__panel">
            {view === 'register' ? <Stack gap={4}>
              <Steps layout="inline" label="注册步骤" items={registerSteps} current={registered ? 1 : 0} />
              {registered ? <Stack gap={4}>
                <Notice tone="success" title="合成申请已受理">请查收示例邮箱中的链接完成设密（本地演示，不发送真实邮件）。</Notice>
                <Button size="large" onClick={() => { setRegistered(false); switchView('login'); }}>返回登录</Button>
              </Stack> : <form onSubmit={event => { event.preventDefault(); setRegistered(true); }}><Stack gap={4}>
                <TextField label="示例邮箱" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="member@example.invalid" required />
                <TextField label="显示姓名" value={name} onChange={event => setName(event.target.value)} placeholder="输入示例姓名" required />
                <Button type="submit" size="large">提交注册申请</Button>
              </Stack></form>}
            </Stack> : method === 'password' ? <Stack gap={4}>
              <Text variant="label">账号密码登录</Text>
              <form onSubmit={event => { event.preventDefault(); setNotice('本地示例提交（未连接服务端）。'); }}><Stack gap={4}>
                <TextField label="邮箱" type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} placeholder="member@example.invalid" required />
                <TextField label="密码" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} placeholder="输入示例密码" required
                  labelAction={<Button variant="quiet" onClick={() => setNotice('请在宿主业务中处理密码找回。')}>忘记密码？</Button>}
                  suffix={<IconButton icon={showPassword ? 'hide' : 'show'} label={showPassword ? '隐藏密码' : '显示密码'} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)} />} />
                {notice && <Notice title={notice} />}
                <Button type="submit" size="large">登录工作空间</Button>
                <Inline><Button variant="quiet" onClick={() => { setMethod('code'); setNotice(''); }}>改用邮箱验证码登录</Button></Inline>
              </Stack></form>
            </Stack> : codeSent ? <Stack gap={4}>
              <Steps layout="inline" label="登录步骤" items={loginSteps} current={1} onStepChange={index => { if (index === 0) { setCodeSent(false); setCode(''); } }} />
              <div className="ds-editorial-entry__chip"><span>{email || 'member@example.invalid'}</span><Button variant="quiet" onClick={() => { setCodeSent(false); setCode(''); }}>修改</Button></div>
              <form onSubmit={event => { event.preventDefault(); setNotice('本地验证码示例提交（未连接服务端）。'); }}><Stack gap={4}>
                <TextField label="验证码" variant="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={event => setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 6))} placeholder="• • • • • •" hint="单个原生数字输入框，支持粘贴与自动填充。"
                  labelAction={<Button variant="quiet" onClick={() => setNotice('已模拟重新发送（本地示例）。')}>重新发送</Button>} />
                {notice && <Notice title={notice} />}
                <Button type="submit" size="large">验证并登录</Button>
                <Inline><Button variant="quiet" onClick={() => { setMethod('password'); setNotice(''); }}>改用密码登录</Button></Inline>
              </Stack></form>
            </Stack> : <Stack gap={4}>
              <Steps layout="inline" label="登录步骤" items={loginSteps} current={0} />
              <form onSubmit={event => { event.preventDefault(); setCodeSent(true); setNotice(''); }}><Stack gap={4}>
                <TextField label="邮箱" type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} placeholder="member@example.invalid" hint="输入邮箱后在原位切换至验证码步骤。" required />
                <Button type="submit" size="large">获取验证码</Button>
                <Inline><Button variant="quiet" onClick={() => { setMethod('password'); setNotice(''); }}>使用密码登录</Button></Inline>
              </Stack></form>
            </Stack>}
          </div>
        </div>
      </div>
    </section>
  </div></div>;
}

export function BackgroundFiltersFixture() {
  const params = new URLSearchParams(location.search);
  const zoom = Number(params.get('zoom')) || 1;
  const fixture = params.get('fixture');
  const [theme, setTheme] = useState<ThemeName>((params.get('theme') || 'rhine') as ThemeName);
  const [reduced, setReduced] = useState(params.get('motion') === 'reduced'), [mounted, setMounted] = useState(true);
  useEffect(() => { document.documentElement.style.zoom = String(zoom); return () => { document.documentElement.style.zoom = ''; }; }, [zoom]);
  return <ThemeProvider theme={theme} onThemeChange={setTheme} data-rhine-motion={reduced ? 'reduced' : 'system'}><div style={{ padding: fixture === 'editorial-entry' ? 0 : 12 }}>
    {fixture === 'list-filters' ? <ListFilterBarGallery /> : fixture === 'editorial-entry' ? <EditorialEntryExample reduced={reduced} /> : <Stack gap={4}>
      <Select label="验收主题" value={theme} onChange={event => setTheme(event.target.value as ThemeName)}>{themes.map(item => <option key={item.name} value={item.name}>{item.label}</option>)}</Select>
      <Checkbox label="减少入口动态" checked={reduced} onChange={event => setReduced(event.target.checked)} />
      <Checkbox label="挂载入口" checked={mounted} onChange={event => setMounted(event.target.checked)} />
      {mounted && <OrbitEntryExample reduced={reduced} />}
    </Stack>}
  </div></ThemeProvider>;
}
