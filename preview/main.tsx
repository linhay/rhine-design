import { ToastEventFixture } from './ToastEventGallery';
import { TableStickyFixture } from './TableStickyGallery';
import { NumberValidationFixture } from './NumberValidationGallery';
import { MetricComparisonGallery, MetricComparisonFixture } from './MetricComparisonGallery';
import { EditorialGallery, EditorialFixture } from './EditorialGallery';
import { GraphiteGallery, GraphiteFixture } from './GraphiteGallery';
import { PeriodicReportGallery, PeriodicReportFixture } from './PeriodicReportGallery';
import { NotificationGallery, NotificationFixture } from './NotificationGallery';
import { ObjectLifecycleGallery, ObjectLifecycleFixture } from './ObjectLifecycleGallery';
import { AutomationSettingsGallery, AutomationSettingsFixture } from './AutomationSettingsGallery';
import { AsyncSnapshotRecipes, AsyncSnapshotRecipesFixture } from './AsyncSnapshotRecipes';
import { ResidentTreeGallery, ResidentTreeFixture } from './ResidentTreeGallery';
import { ParameterConfigGallery, ParameterConfigFixture } from './ParameterConfigGallery';
import { ListCardRecipes, ListCardRecipesFixture } from './ListCardRecipes';
import { ChatLayoutFixture } from './ChatLayoutFixture';
import { ChatMemberLinkFixture } from './ChatMemberLinkFixture';
import { ResponsiveActionsGallery, ResponsiveActionsFixture } from './ResponsiveActionsGallery';
import { NeutralGallery, NeutralFixture } from './NeutralGallery';
import { CompactTemplateGallery, CompactTemplateFixture } from './CompactTemplateGallery';
import { LabelActionGallery, LabelActionFixture } from './LabelActionGallery';
import { TimelineDensityFixture } from './TimelineDensityFixture';
import { TemplateSettingsGallery, TemplateSettingsFixture, SwitchRowsExample, MappingDensityExamples } from './TemplateSettingsGallery';
import { RemoteSelectionGallery, RemoteSelectionFixture } from './RemoteSelectionGallery';
import { ObjectReadingGallery, ObjectReadingFixture } from './ObjectReadingGallery';
import { SettingsCompositionGallery, SettingsCompositionFixture } from './SettingsCompositionGallery';
import { TrayUsageGallery, TrayUsageFixture } from './TrayUsageGallery';
import { ChatGallery } from './ChatGallery';
import { BackgroundFiltersFixture } from './BackgroundFiltersFixture';
import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Badge, Button, Checkbox, IconButton, Link, Logo, Notice, Progress, SegmentedControl, Select, SelectionCard, Skeleton, Stack, Surface, Tabs, Text, TextField, Toolbar, type TextVariant } from '../components/index';
import './preview.css';
import { OverlayBoundsFixture, OverlayBoundsGallery } from './OverlayBoundsGallery';
import { SettingsDialogGallery, SettingsDialogFixture } from './SettingsDialogGallery';
import { ThemePickerGallery, ThemePickerFixture } from './ThemePickerGallery';
import { CommonGallery, DataCaptionFixture } from './CommonGallery';
import { MotionGallery } from './MotionGallery';
import { StartupGallery } from './StartupGallery';
import { PatternGallery } from './PatternGallery';
import { GalleryShell } from './GalleryShell';

import { SpacingGallery } from './SpacingGallery';
import { LineHeightGallery } from './LineHeightGallery';
import { SubscriptionGallery } from './SubscriptionGallery';
import { BackgroundGallery } from './BackgroundGallery';
import { OrbitGallery } from './OrbitGallery';
import { NeutronStarGallery } from './NeutronStarGallery';
import { AdvancedDataGallery, AdvancedFormsGallery, MediaGallery, ShellGallery } from './ExtensionsGallery';
import { MonitoringGallery } from './MonitoringGallery';
import { DateRangeFilterGallery } from './DateRangeFilterGallery';
import { ListFilterBarGallery } from './ListFilterBarGallery';
import { CompactAccountGallery } from './CompactAccountGallery';
import { CompactFilterBarGallery } from './CompactFilterBarGallery';
import { DenseFilterControlsGallery } from './DenseFilterControlsGallery';
import { CheckboxRowGallery } from './CheckboxRowGallery';
import { ComponentTypographyGallery } from './ComponentTypographyGallery';
import { NavActionsGallery } from './NavActionsGallery';
import { SingleSearchGallery } from './SingleSearchGallery';
import { CompactSelectionGallery } from './CompactSelectionGallery';
import { ButtonActionsGallery } from './ButtonActionsGallery';
import { SummaryTabsGallery } from './SummaryTabsGallery';
import { ChatFoundationGallery } from './ChatFoundationGallery';
import { ChatFoundationComponentGallery } from './ChatFoundationComponentGallery';
import { isChatFoundationComponent } from './chat-foundation-navigation';
import { ComponentOverview, GapPanel } from './ComponentOverview';
import { findAntdComponent, galleryView, isGapSection } from './antd-overview';
import { ProvidedGallery, providedGalleryIds } from './ProvidedGallery';
import { ParityGallery, parityGalleryIds } from './ParityGallery';
import { FormIntegrationGallery } from './FormIntegrationGallery';
import { RichTextGallery } from './RichTextGallery';
import {TagInputGallery,DisclosureCompositionGallery,MenuCompositionGallery} from './InputCompositionGallery';
import {StructuredTooltipGallery,DialogGateGallery,ThresholdSliderGallery,SelectionLifecycleGallery,DataRowGallery} from './InteractionContractsGallery';
import { DividerGallery } from './DividerGallery';
import { SegmentedGallery } from './SegmentedGallery';
import type { ReactNode } from 'react';

const deprecatedHints: Record<string, { target: string; href: string; label: string }> = {
  dropdown: { target: 'Menu', href: '#menu', label: 'Dropdown 属于薄封装，建议优先使用 Menu' },
  'auto-complete': { target: 'Combobox', href: '#select', label: 'AutoComplete 属于薄封装，建议优先使用 Combobox' },
  popconfirm: { target: 'Popover', href: '#popover', label: 'Popconfirm 属于薄封装，建议优先使用 Popover 组合' },
  message: { target: 'Notice / Toast', href: '#alert', label: 'Message 属于薄封装，建议优先使用 Notice 或 Toast' },
  notification: { target: 'Notice / Toast', href: '#alert', label: 'Notification 属于薄封装，建议优先使用 Notice 或 Toast' },
  flex: { target: 'Stack / Inline', href: '#space', label: 'Flex 与 Stack / Inline 重叠，建议优先使用 Stack / Inline' },
  card: { target: 'Surface', href: '#layout', label: 'Card 属于薄封装，建议优先使用 Surface' },
  form: { target: '原生 form + Fieldset', href: '#form-workflow', label: 'Form 仅做默认提交拦截，建议直接使用原生 form 配合 Fieldset / ErrorSummary' },
};

function ComponentStageBody({ kicker, description, sectionId, children }: { kicker: string; description?: string; sectionId: string; children: ReactNode }) {
  const deprecated = deprecatedHints[sectionId];
  return (
    <>
      <p className="ds-kicker ds-section-kicker">{kicker}</p>
      {description && <p className="ds-section-lead">{description}</p>}
      {deprecated && (
        <p className="ds-deprecation-bar">
          <span>收敛建议</span>
          <span>{deprecated.label}，</span>
          <a href={deprecated.href}>前往 {deprecated.target}</a>
        </p>
      )}
      <div className="ds-stage">
        <div className="ds-stage__head">
          <span className="ds-stage__kicker">LIVE PREVIEW / 实时交互舞台</span>
        </div>
        <div className="ds-stage__body">{children}</div>
      </div>
    </>
  );
}

function Gallery() {
  const [motion, setMotion] = useState('system');
  const [logoReplay, setLogoReplay] = useState(0);
  const [previewPage, setPreviewPage] = useState('oauth');
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState(false);
  const [showSelectionIndicator, setShowSelectionIndicator] = useState(false);
  const [tab, setTab] = useState('tokens');
  const [metric, setMetric] = useState('tokens');
  const [progress, setProgress] = useState<number | null>(38);
  const [field, setField] = useState('');
  const [secret, setSecret] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [otp, setOtp] = useState('');
  const [showError, setShowError] = useState(false);
  const [notice, setNotice] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const simulate = () => { setBusy(true); timer.current = setTimeout(() => { setBusy(false); setNotice(true); }, 900); };
  return <GalleryShell motion={motion} onMotionChange={setMotion}>{section => {
    const official = findAntdComponent(section);
    const view = galleryView(section);
    if (section === 'divider') return <DividerGallery />;
    if (section === 'segmented') return <SegmentedGallery />;
    if (section==='tag-input'||section==='menu-actions'||section==='disclosure') return <section className="ds-section"><Text as="h1" variant="section">{section==='tag-input'?'TagInput 自由标签':section==='menu-actions'?'Menu 分组与受控选择':'Disclosure 富摘要与首次展开'}</Text><ComponentStageBody sectionId={section} kicker="02 / 组合输入" description={official?.note}>{section==='tag-input'?<TagInputGallery/>:section==='menu-actions'?<MenuCompositionGallery/>:<DisclosureCompositionGallery/>}</ComponentStageBody></section>;
    if (['tooltip','modal','slider','remote-lifecycle','table','tree-select'].includes(section)) return <section className="ds-section"><Text as="h1" variant="section">{official?official.en+' '+official.zh:'远程多选生命周期'}</Text><ComponentStageBody sectionId={section} kicker={`02 / ${official?.category ?? '交互契约'}`} description={official?.note}>{section==='tooltip'?<StructuredTooltipGallery/>:section==='modal'?<DialogGateGallery/>:section==='slider'?<ThresholdSliderGallery/>:section==='table'?<DataRowGallery/>:<SelectionLifecycleGallery tree={section==='tree-select'}/>}</ComponentStageBody></section>;
    if (providedGalleryIds.includes(section as typeof providedGalleryIds[number])) return <section className="ds-section"><Text as="h1" variant="section">{official ? `${official.en} ${official.zh}` : section}</Text><ComponentStageBody sectionId={section} kicker={`02 / ${official?.category ?? '基础组件'}`} description={official?.note}><ProvidedGallery id={section} /></ComponentStageBody></section>;
    if (parityGalleryIds.includes(section as typeof parityGalleryIds[number])) return <section className="ds-section"><Text as="h1" variant="section">{official ? `${official.en} ${official.zh}` : section}</Text><ComponentStageBody sectionId={section} kicker={`02 / ${official?.category ?? '基础组件'}`} description={official?.note}><ParityGallery id={section} /></ComponentStageBody></section>;
    if (isGapSection(section) && official) return <GapPanel entry={official} />;
    return <>
    {official?.renders && official.renders !== section && <p className="ds-caption">{official.en} {official.zh} · {official.coverage === 'present' ? '已有' : '部分覆盖'}。{official.note}下面是现有展台，不是新的空组件。</p>}
    {view === 'form-integration' && <FormIntegrationGallery />}
    {view === 'rich-text' && <RichTextGallery />}
    {view === 'metric-comparison' && <MetricComparisonGallery />}
    {view === 'periodic-report' && <PeriodicReportGallery />}
    {view === 'personal-notifications' && <NotificationGallery />}
    {view === 'object-lifecycle' && <ObjectLifecycleGallery />}
    {view === 'automation-settings' && <AutomationSettingsGallery />}
    {view === 'parameter-config' && <ParameterConfigGallery />}
    {view === 'resident-tree' && <ResidentTreeGallery />}
    {view === 'editorial-layout' && <EditorialGallery />}
    {view === 'graphite' && <GraphiteGallery />}
    {view === 'neutral' && <NeutralGallery />}
    {view === 'theme-picker' && <ThemePickerGallery />}
    {view === 'tray-usage' && <TrayUsageGallery />}
    {view === 'settings-composition' && <SettingsCompositionGallery />}
    {view === 'object-reading' && <ObjectReadingGallery />}
    {view === 'template-settings' && <><TemplateSettingsGallery /><CompactTemplateGallery /><MappingDensityExamples /><SwitchRowsExample /></>}
    {view === 'settings-dialog' && <SettingsDialogGallery />}
    {view === 'overlay-bounds' && <OverlayBoundsGallery />}
    {view === 'monitoring' && <MonitoringGallery />}
    {view === 'date-range-filter' && <DateRangeFilterGallery />}
    {view === 'list-filter-bar' && <ListFilterBarGallery />}
    {view === 'compact-account' && <CompactAccountGallery />}
    {view === 'compact-filters' && <><LabelActionGallery /><RemoteSelectionGallery /><CompactFilterBarGallery /><DenseFilterControlsGallery /></>}
    {view === 'checkbox-rows' && <CheckboxRowGallery />}
    {view === 'component-typography' && <ComponentTypographyGallery />}
    {view === 'nav-actions' && <NavActionsGallery />}
    {view === 'agent-chat' && <ChatGallery />}
    {view === 'single-search' && <SingleSearchGallery />}
    {view === 'compact-selection' && <CompactSelectionGallery />}
    {view === 'responsive-actions' && <ResponsiveActionsGallery />}
    {view === 'button-actions' && <ButtonActionsGallery />}
    {view === 'summary-tabs' && <SummaryTabsGallery />}
    {view === 'list-card-recipes' && <ListCardRecipes />}
    {view === 'async-snapshot-recipes' && <AsyncSnapshotRecipes />}
    {view === 'backgrounds' && <BackgroundGallery />}
    {view === 'chat-foundation' && <ChatFoundationGallery />}
    {isChatFoundationComponent(section) && <ChatFoundationComponentGallery componentId={section} />}
    {view === 'app-shell' && <ShellGallery />}
    {view === 'orbit' && <OrbitGallery />}
    {view === 'neutron-star' && <NeutronStarGallery />}
    {view === 'advanced-forms' && <AdvancedFormsGallery />}
    {view === 'advanced-data' && <AdvancedDataGallery />}
    {view === 'media' && <MediaGallery />}
    {view === 'subscriptions' && <SubscriptionGallery />}
    {view === 'top' && <>
      <div className="ds-hero"><div><p className="ds-kicker">00 / CATALOG</p><h1>组件总览</h1><p>克制、高密度的桌面端与数据应用组件体系。展台运行当前源码，接入前请核对<Link href="https://github.com/linhay/rhine-design/blob/main/CHANGELOG.md">版本记录</Link>。</p></div></div>
      <ComponentOverview />
    </>}


      {['navigation','form-workflow','patterns'].includes(view) && <PatternGallery section={view} />}
      {view === 'spacing' && <SpacingGallery />}
      {view === 'startup' && <StartupGallery reduced={motion==='reduced'} />}
      {view === 'motion' && <MotionGallery reduced={motion==='reduced'} />}
      {view === 'brand' && <section id="brand">
        <div className="ds-hero"><div><p className="ds-kicker">00 / BRAND</p><h1>三角构架 · Rhine Design</h1><p>浅色与深色共用同一份矢量母版，图形在方形画布内水平、垂直居中。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">00.1 / 品牌标志舞台</span><span className="ds-caption">240ms 单次归位 · 默认静态</span></div>
          <div className="ds-logo-pair">
            <div className="ds-logo-stage"><Logo variant="icon" size={192} theme="light" /><span>浅色 / LIGHT</span></div>
            <div className="ds-logo-stage ds-logo-stage--dark"><Logo variant="icon" size={192} theme="dark" /><span>深色 / DARK</span></div>
          </div>
          <div className="ds-grid"><Surface><div className="ds-component-title"><h3>Logo · 尺寸与组合</h3><span>16 / 24 / 32 / 48 / 64px</span></div><div className="ds-row">{[16,24,32,48,64].map(size=><Logo key={size} size={size} label={`Rhine Design ${size}px`} />)}</div><div className="ds-gap-top"><Logo variant="lockup" size={48} /></div></Surface>
            <Surface><div className="ds-component-title"><h3>Logo · 三块归位</h3><span>240ms / 单次入场</span></div><div className="ds-row"><Logo key={logoReplay} size={80} animate /><Button variant="secondary" onClick={()=>setLogoReplay(value=>value+1)}>重播标志动画</Button></div><p className="ds-caption">默认静态；减少动态时直接呈现。标志不表示同步进度。</p></Surface></div>
        </div>
      </section>}

      {view === 'foundation' && <section id="foundation">
        <div className="ds-hero"><div><p className="ds-kicker">01 / FOUNDATION</p><h1>同一套变量，贯穿所有组件</h1><p>颜色、字形、间距与动效集中定义，业务页面只消费语义变量。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">01.1 / 主题色板</span></div>
          <div className="ds-palette">{[['PAPER','#F2F1E9'],['INK','#242B28'],['SAGE','#E5ECE3'],['GREEN','#425C4B'],['SIGNAL','#C65C34']].map(([name,color])=><div key={name}><div style={{background:color}} /><strong>{name}</strong><code>{color}</code></div>)}</div>
        </div>
        <div className="ds-spec-grid">
          <div><h3 className="ds-spec-title">排版与间距变量</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>用途</th></tr></thead><tbody><tr><td>--rhine-text-title</td><td>30px / 38px</td><td>页面标题</td></tr><tr><td>--rhine-text-body</td><td>14px / 22px</td><td>默认正文</td></tr><tr><td>--rhine-radius-card</td><td>4px / 3px</td><td>卡片与控件圆角</td></tr><tr><td>--rhine-duration-panel</td><td>120–240ms</td><td>交互过渡时长</td></tr></tbody></table></div>
          <div><h3 className="ds-spec-title">展台纸面变量（预览壳层）</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>用途</th></tr></thead><tbody><tr><td>--ds-canvas</td><td>#F7F5F0</td><td>暖纸画布底色</td></tr><tr><td>--ds-sidebar-bg</td><td>#F2EFE9</td><td>左侧暖灰目录</td></tr><tr><td>--ds-stage-bg</td><td>#FDFCFA</td><td>实时交互舞台</td></tr><tr><td>--ds-accent</td><td>#2F4F3E</td><td>提纯苔绿强调</td></tr></tbody></table></div>
        </div>
      </section>}

      {view === 'typography' && <section id="typography">
        <div className="ds-hero"><div><p className="ds-kicker">TYPE / 字体与排版</p><h1>字体与文字 · 清晰先于装饰</h1><p>系统无衬线用于中英文正文；等宽字体用于路径、模型标识和代码。业务字号不低于 12px，中文不增加装饰字距。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">TYPE.1 / 实时交互舞台</span><span className="ds-caption">系统无衬线 + 等宽数字对齐</span></div>
          <Surface><div className="ds-type-scale">{([
            ['title','30 / 38 · 600','连接你的工作空间'],
            ['section','18 / 26 · 600','数据概览'],
            ['heading','16 / 24 · 600','研究账号 A'],
            ['body','14 / 22 · 400','选择一个项目后，继续你的工作。'],
            ['label','14 / 22 · 500','在浏览器中登录'],
            ['caption','12 / 18 · 400','最近检查 14:32 · 上海时区'],
            ['overline','12 / 18 · 500','连接方式'],
            ['metric','26 / 32 · 600','1,280.00'],
            ['code','12 / 20 · 400','~/.codex/auth.json'],
          ] satisfies [TextVariant,string,string][]).map(([variant,spec,sample])=><div className="ds-type-row" key={variant}><div><Text variant="code">{variant}</Text><Text variant="caption" tone="muted">{spec}</Text></div><Text variant={variant}>{sample}</Text></div>)}</div></Surface>
          <LineHeightGallery />
          <div className="ds-grid"><Surface><Text as="h3" variant="heading">中英文与数字</Text><div className="ds-type-copy"><Text>已完成 128 次请求，共使用 1.4M Token。</Text><Text numeric>预估费用 $5.44 · 平均耗时 2.4 s</Text><Text tone="muted" variant="caption">2026-10-22 14:32 · 上海（UTC+8）</Text><Text variant="overline" lang="en">Usage / Today</Text><Text>未采集的数据显示「—」，不替换为 0。小数位按指标语义固定，原始值保持可查。</Text></div></Surface>
          <Surface><Text as="h3" variant="heading">换行与状态文案</Text><div className="ds-type-copy"><Text>长标题、错误原因和下一步操作允许自然换行。</Text><Text variant="code">example-very-long-model-identifier-for-wrapping-preview-2026-10-22</Text><Text tone="error">暂时无法读取列表。请检查连接后重试。</Text><Text variant="caption" tone="muted">文字不缩放、不跑马灯、不逐字播放；复制或展开应能获取完整内容。</Text></div></Surface></div>
          <Toolbar title="Rhine Design / 设计评审" description="工具栏与静态页面样稿共用一套样式。">
            <Select label="页面示例" value={previewPage} onChange={event=>setPreviewPage(event.target.value)}><option value="oauth">项目列表</option><option value="usage">数据概览</option></Select>
            <Select label="场景示例" defaultValue="normal"><option value="normal">正常</option><option value="loading">读取中 / 等待授权</option></Select>
          </Toolbar>
          <div className="ds-grid"><Select label="错误状态" defaultValue="" error="请选择一个页面后继续。"><option value="" disabled>请选择</option><option value="usage">数据概览</option></Select><Select label="禁用状态" disabled defaultValue="fixed" hint="原生菜单保留键盘操作，箭头不接收点击。"><option value="fixed">暂不可更改</option></Select></div>
        </div>
        <div className="ds-spec-grid">
          <div><h3 className="ds-spec-title">核心字阶变量</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>用途</th></tr></thead><tbody><tr><td>--rhine-text-title</td><td>30px / 38px</td><td>主标题</td></tr><tr><td>--rhine-text-section</td><td>18px / 26px</td><td>章节标题</td></tr><tr><td>--rhine-text-body</td><td>14px / 22px</td><td>默认正文</td></tr><tr><td>--rhine-text-caption</td><td>12px / 18px</td><td>辅助与时间</td></tr></tbody></table></div>
          <div><h3 className="ds-spec-title">字重与等宽规则</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>适用范围</th></tr></thead><tbody><tr><td>--rhine-weight-heading</td><td>600</td><td>标题与数值</td></tr><tr><td>--rhine-weight-label</td><td>500</td><td>控件标签</td></tr><tr><td>--rhine-weight-regular</td><td>400</td><td>长文本正文</td></tr><tr><td>--rhine-mono</td><td>monospace</td><td>路径、代码与索引</td></tr></tbody></table></div>
        </div>
      </section>}

      {view === 'actions' && <section id="actions">
        <div className="ds-hero"><div><p className="ds-kicker">02 / 交互操作</p><h1>按钮与输入控件</h1><p>操作有分量，反馈不打断，处理中保持尺寸和键盘焦点稳定。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">02.1 / 实时交互舞台</span><span className="ds-caption">悬停 120ms · 按下 80ms</span></div>
          <div className="ds-grid">
            <Surface><div className="ds-component-title"><h3>Button</h3><span>主操作 / 次操作 / 轻操作 / 危险</span></div><div className="ds-row"><Button busy={busy} busyLabel="正在保存" onClick={simulate}>保存修改</Button><Button variant="secondary" onClick={()=>setNotice(false)}>取消提示</Button><Button variant="quiet" onClick={()=>setNotice(true)}>查看反馈</Button><Button variant="danger" disabled>删除记录</Button></div><p className="ds-caption">处理中保持尺寸和键盘焦点，阻止重复提交。</p><Button disabled>暂不可用</Button></Surface>
            <Surface><div className="ds-component-title"><h3>TextField</h3><span>标题动作 / 内嵌后缀 / 验证码</span></div><Stack gap={4}>
              <TextField label="显示名称" value={field} onChange={event=>setField(event.target.value)} hint="此字段仅演示输入状态，不保存数据。" error={showError&&!field.trim()?'请输入显示名称':undefined} placeholder="例如：研究工作区" />
              <TextField label="示例密码" type={showSecret?'text':'password'} value={secret} onChange={event=>setSecret(event.target.value)} placeholder="输入示例密码"
                labelAction={<Button variant="quiet" onClick={()=>setNotice(true)}>示例帮助</Button>}
                suffix={<IconButton icon={showSecret?'hide':'show'} label={showSecret?'隐藏密码':'显示密码'} aria-pressed={showSecret} onClick={()=>setShowSecret(value=>!value)} />} />
              <TextField label="6 位验证码" variant="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} onChange={event=>setOtp(event.target.value.replace(/[^0-9]/g,'').slice(0,6))} placeholder="• • • • • •" />
              <div className="ds-row"><Button variant="secondary" onClick={()=>setShowError(true)}>验证输入</Button></div>
            </Stack></Surface>
          </div>
        </div>
      </section>}

      {view === 'selection' && <section id="selection">
        <div className="ds-hero"><div><p className="ds-kicker">03 / 选择与切换</p><h1>选择清楚，位置稳定</h1><p>同一位置切换底色与边界而不抬升卡片，保留隐藏面板状态与方向键切换。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">03.1 / 实时交互舞台</span><span className="ds-caption">背景与边界 120ms · 面板 180ms</span></div>
          <div className="ds-grid">
            <div><Checkbox label="显示卡片勾选框" checked={showSelectionIndicator} onChange={event => setShowSelectionIndicator(event.target.checked)} /><SelectionCard showIndicator={showSelectionIndicator} label="可选择容器" selected={selected} onSelectedChange={setSelected}><span className="ds-caption">适用于账号、模板或可取消选择项。<br />同一位置切换底色与边框，不抬升卡片。</span><div className="ds-gap-top"><Badge tone={selected?'success':'neutral'}>{selected?'已选择':'未选择'}</Badge></div></SelectionCard><p className="ds-caption">SelectionCard · 背景与边界 120ms</p></div>
            <Surface><div className="ds-component-title"><h3>SegmentedControl</h3><span>原生单选 / 120ms</span></div><SegmentedControl label="展示指标" items={[{value:'tokens',label:'Token'},{value:'requests',label:'请求数'},{value:'cost',label:'费用',disabled:true}]} value={metric} onValueChange={setMetric} /><p className="ds-caption">当前指标：{metric==='tokens'?'Token':'请求数'}。方向键切换，自动跳过禁用项。</p></Surface>
          </div>
          <Surface><div className="ds-component-title"><h3>Tabs</h3><span>下划线与内容进入 180ms</span></div><Tabs label="组件说明" value={tab} onValueChange={setTab} items={[{value:'tokens',label:'视觉变量',content:<p>颜色、间距、字体与动效集中定义。业务页面只消费语义变量。</p>},{value:'disabled',label:'预留示例',disabled:true,content:null},{value:'motion',label:'动效规则',content:<p>内容进入最多移动 3px。保留隐藏面板状态，切换不触发重复业务操作。</p>}]} /></Surface>
          <Text>需要同时展示对象身份和状态时，查看<a href="#summary-tabs">带摘要的页签规范与交互展台</a>。</Text>
        </div>
        <div className="ds-spec-grid">
          <div><h3 className="ds-spec-title">交互时序变量</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>用途</th></tr></thead><tbody><tr><td>--rhine-duration-hover</td><td>120ms</td><td>边界与底色切换</td></tr><tr><td>--rhine-duration-panel</td><td>180ms</td><td>页签指示与内容入场</td></tr><tr><td>--rhine-motion-distance</td><td>3px</td><td>最大位移动效距离</td></tr></tbody></table></div>
          <div><h3 className="ds-spec-title">选择语义边界</h3><table className="ds-spec-table"><thead><tr><th>组件</th><th>关键约束</th></tr></thead><tbody><tr><td>SelectionCard</td><td>selected 与 disabled 独立，不抬升位移</td></tr><tr><td>SegmentedControl</td><td>方向键自动跳过禁用项，不是导航</td></tr><tr><td>Tabs</td><td>切换保留隐藏面板草稿，不触发保存</td></tr></tbody></table></div>
        </div>
      </section>}

      {view === 'feedback' && <section id="feedback">
        <div className="ds-hero"><div><p className="ds-kicker">04 / 状态与反馈</p><h1>告诉用户发生了什么</h1><p>颜色和动画只增强反馈，状态文字始终可见；未知进度不冒充百分比。</p></div></div>
        <div className="ds-stage">
          <div className="ds-stage__head"><span className="ds-stage__kicker">04.1 / 实时交互舞台</span><span className="ds-caption">提示 200ms · 进度 240ms · 骨架 1400ms</span></div>
          <div className="ds-row"><Badge>未开始</Badge><Badge tone="success">已完成</Badge><Badge tone="warning">需要处理</Badge><Badge tone="error">操作失败</Badge></div>
          <div className="ds-grid">
            <Surface><div className="ds-component-title"><h3>Progress</h3><span>数值更新 240ms</span></div><Progress label="进度示例" value={progress} /><div className="ds-row ds-gap-top"><Button variant="secondary" onClick={()=>setProgress(value=>value===null?38:Math.min(100,value+20))}>推进进度</Button><Button variant="quiet" onClick={()=>setProgress(value=>value===null?38:null)}>切换未知进度</Button></div><p className="ds-caption">只有真实进度才显示百分比；未知进度单独表达。</p></Surface>
            <Surface><div className="ds-component-title"><h3>Skeleton</h3><span>1400ms 低幅明暗</span></div>{loading?<Skeleton label="正在读取组件示例" />:<p className="ds-loaded">内容已准备好。加载占位与内容共用容器。</p>}<div className="ds-gap-top"><Button variant="secondary" onClick={()=>setLoading(value=>!value)}>切换加载状态</Button></div></Surface>
          </div>
          <div className="ds-row"><Button variant="secondary" onClick={()=>setNotice(value=>!value)}>切换提示</Button></div>
          {notice&&<Notice tone="success" title="修改已保存（演示）" action={<Button variant="quiet" onClick={()=>setNotice(false)}>关闭提示</Button>}>这是组件的本地反馈，没有写入任何业务数据。</Notice>}
          <Notice tone="warning" title="状态文字始终可见">颜色和动画只增强反馈，不承担唯一的状态含义。</Notice>
        </div>
        <div className="ds-spec-grid">
          <div><h3 className="ds-spec-title">反馈动效变量</h3><table className="ds-spec-table"><thead><tr><th>Token</th><th>Value</th><th>用途</th></tr></thead><tbody><tr><td>--rhine-duration-notice</td><td>200ms</td><td>提示条显现过渡</td></tr><tr><td>--rhine-duration-progress</td><td>240ms</td><td>进度条数值更新</td></tr><tr><td>--rhine-duration-skeleton</td><td>1400ms</td><td>低幅明暗占位周期</td></tr></tbody></table></div>
          <div><h3 className="ds-spec-title">状态真实性原则</h3><table className="ds-spec-table"><thead><tr><th>组件</th><th>关键约束</th></tr></thead><tbody><tr><td>Progress</td><td>未知进度单独表达，不估算百分比</td></tr><tr><td>Skeleton</td><td>读取失败不用骨架覆盖已有内容</td></tr><tr><td>Notice</td><td>状态文字常显，失败保留恢复入口</td></tr></tbody></table></div>
        </div>
      </section>}


      {['data','forms','utilities','overlays'].includes(view) && <CommonGallery key={view} section={view} />}
    </>;
  }}</GalleryShell>;

}

createRoot(document.getElementById('root')!).render(<StrictMode>{new URLSearchParams(location.search).get('fixture') === 'toast-events' ? <ToastEventFixture /> : new URLSearchParams(location.search).get('fixture') === 'table-sticky' ? <TableStickyFixture /> : new URLSearchParams(location.search).get('fixture') === 'number-validation' ? <NumberValidationFixture /> : new URLSearchParams(location.search).get('fixture') === 'metric-comparison' ? <MetricComparisonFixture /> : new URLSearchParams(location.search).get('fixture') === 'editorial-layout' ? <EditorialFixture /> : new URLSearchParams(location.search).get('fixture') === 'periodic-report' ? <PeriodicReportFixture /> : new URLSearchParams(location.search).get('fixture') === 'personal-notifications' ? <NotificationFixture /> : new URLSearchParams(location.search).get('fixture') === 'object-lifecycle' ? <ObjectLifecycleFixture /> : new URLSearchParams(location.search).get('fixture') === 'automation-settings' ? <AutomationSettingsFixture /> : new URLSearchParams(location.search).get('fixture') === 'data-caption' ? <DataCaptionFixture /> : new URLSearchParams(location.search).get('fixture') === 'async-snapshot-recipes' ? <AsyncSnapshotRecipesFixture /> : new URLSearchParams(location.search).get('fixture') === 'resident-tree' ? <ResidentTreeFixture /> : new URLSearchParams(location.search).get('fixture') === 'parameter-config' ? <ParameterConfigFixture /> : new URLSearchParams(location.search).get('fixture') === 'list-card-recipes' ? <ListCardRecipesFixture /> : new URLSearchParams(location.search).get('fixture') === 'chat-member-link' ? <ChatMemberLinkFixture /> : new URLSearchParams(location.search).get('fixture') === 'responsive-actions' ? <ResponsiveActionsFixture /> : new URLSearchParams(location.search).get('fixture') === 'compact-template' ? <CompactTemplateFixture /> : new URLSearchParams(location.search).get('fixture') === 'chat-layout' ? <ChatLayoutFixture /> : new URLSearchParams(location.search).get('fixture') === 'graphite' ? <GraphiteFixture /> : new URLSearchParams(location.search).get('fixture') === 'neutral' ? <NeutralFixture /> : new URLSearchParams(location.search).get('fixture') === 'label-action' ? <LabelActionFixture /> : new URLSearchParams(location.search).get('fixture') === 'timeline-density' ? <TimelineDensityFixture /> : new URLSearchParams(location.search).get('fixture') === 'template-settings' ? <TemplateSettingsFixture /> : new URLSearchParams(location.search).get('fixture') === 'remote-selection' ? <RemoteSelectionFixture /> : new URLSearchParams(location.search).get('fixture') === 'object-reading' ? <ObjectReadingFixture /> : ['orbit-entry', 'editorial-entry', 'list-filters'].includes(new URLSearchParams(location.search).get('fixture') || '') ? <BackgroundFiltersFixture /> : new URLSearchParams(location.search).get('fixture') === 'overlay-bounds' ? <OverlayBoundsFixture /> : new URLSearchParams(location.search).get('fixture') === 'settings-dialog' ? <SettingsDialogFixture /> : new URLSearchParams(location.search).get('fixture') === 'theme-picker' ? <ThemePickerFixture /> : new URLSearchParams(location.search).get('fixture') === 'settings-composition' ? <SettingsCompositionFixture /> : new URLSearchParams(location.search).get('fixture') === 'tray-usage' ? <TrayUsageFixture /> : <Gallery />}</StrictMode>);
