import type { NavGroup, NavItem } from '../components';

export interface SidebarEntry {
  id: string;
  label: string;
  aliases?: readonly string[];
  aliasHint?: string;
  isRecipe?: boolean;
}

export interface SidebarGroupDef {
  id: string;
  tier: 'top' | 'foundations' | 'components' | 'modules' | 'recipes';
  label: string;
  defaultOpen: boolean;
  items: readonly SidebarEntry[];
}

export interface FilteredSidebarItem extends NavItem {
  aliasHint?: string;
  isRecipe?: boolean;
}

export interface FilteredSidebarGroup {
  id: string;
  tier: SidebarGroupDef['tier'];
  label: string;
  defaultOpen: boolean;
  items: readonly FilteredSidebarItem[];
}

export const sidebarGroups: readonly SidebarGroupDef[] = [
  {
    id: 'top',
    tier: 'top',
    label: '',
    defaultOpen: true,
    items: [{ id: 'top', label: '组件总览', aliases: ['Overview', 'Catalog', '首页'] }],
  },
  {
    id: 'foundations',
    tier: 'foundations',
    label: '01 · 基础规范与主题',
    defaultOpen: true,
    items: [
      { id: 'foundation', label: '视觉基础', aliases: ['Tokens', 'Color', '色彩'] },
      { id: 'typography', label: 'Typography 排版', aliases: ['字体', 'Text', '字阶', 'component-typography'] },
      { id: 'spacing', label: '间距与组合', aliases: ['Spacing', '密度'] },
      { id: 'brand', label: '品牌标志', aliases: ['Logo', '三角构架'] },
      { id: 'motion', label: '动效实验室', aliases: ['Motion', '动画'] },
      { id: 'startup', label: '启动动画', aliases: ['Startup'] },
      { id: 'theme-picker', label: '主题选择', aliases: ['ThemePicker', 'ThemePreview', '主题'] },
      { id: 'graphite', label: '石墨夜间', aliases: ['Graphite', '暗色', 'Dark'] },
      { id: 'neutral', label: '中性轻量', aliases: ['Neutral'] },
      { id: 'backgrounds', label: '场景背景', aliases: ['Background'] },
      { id: 'orbit', label: '轨道星空', aliases: ['OrbitBackdrop'] },
      { id: 'neutron-star', label: '中子星', aliases: ['NeutronStarBackdrop'] },
      { id: 'config-provider', label: 'ConfigProvider 全局配置', aliases: ['useConfig', '局部密度'] },
      { id: 'border-beam', label: 'BorderBeam 边框流光', aliases: ['装饰边框'] },
    ],
  },
  {
    id: 'comp-actions',
    tier: 'components',
    label: '02 · 动作与图标',
    defaultOpen: false,
    items: [
      { id: 'button', label: 'Button 按钮', aliases: ['通用', 'ButtonLink', 'IconButton', 'Link', 'CopyButton', 'ResponsiveActions', 'button-actions', 'actions'] },
      { id: 'float-button', label: 'FloatButton 悬浮按钮', aliases: ['通用'] },
      { id: 'icon', label: 'Icon 图标', aliases: ['通用', 'iconNames', 'PlatformMark'] },
      { id: 'util', label: 'Util 工具类', aliases: ['其他', 'classNames', 'clamp'] },
    ],
  },
  {
    id: 'comp-layout',
    tier: 'components',
    label: '02 · 布局与容器',
    defaultOpen: false,
    items: [
      { id: 'layout', label: 'Layout 布局', aliases: ['布局', 'AppShell', 'Surface', 'Card', '卡片', 'app-shell'], aliasHint: '含 Surface / 替代 Card' },
      { id: 'grid', label: 'Grid 栅格', aliases: ['布局', 'Columns', 'Column'] },
      { id: 'space', label: 'Space 间距', aliases: ['布局', 'Stack', 'Inline', 'Flex', '弹性布局'], aliasHint: '替代 Flex' },
      { id: 'divider', label: 'Divider 分割线', aliases: ['布局', 'utilities'] },
      { id: 'splitter', label: 'Splitter 分隔面板', aliases: ['布局'] },
      { id: 'masonry', label: 'Masonry 瀑布流', aliases: ['布局'] },
      { id: 'affix', label: 'Affix 固钉', aliases: ['其他'] },
      { id: 'app', label: 'App 包裹组件', aliases: ['其他'] },
    ],
  },
  {
    id: 'comp-nav',
    tier: 'components',
    label: '02 · 导航与切换',
    defaultOpen: false,
    items: [
      { id: 'menu', label: 'Menu 导航菜单', aliases: ['导航', 'NavigationMenu', 'SideNav', 'Dropdown', '下拉菜单', 'menu-actions'], aliasHint: '替代 Dropdown' },
      { id: 'breadcrumb', label: 'Breadcrumb 面包屑', aliases: ['导航', 'Breadcrumbs', 'navigation'] },
      { id: 'tabs', label: 'Tabs 标签页', aliases: ['导航', 'summary-tabs'] },
      { id: 'segmented', label: 'Segmented 分段控制器', aliases: ['数据展示', 'SegmentedControl', 'selection'] },
      { id: 'steps', label: 'Steps 步骤条', aliases: ['导航'] },
      { id: 'pagination', label: 'Pagination 分页', aliases: ['导航', 'data'] },
      { id: 'anchor', label: 'Anchor 锚点', aliases: ['导航'] },
    ],
  },
  {
    id: 'comp-entry',
    tier: 'components',
    label: '02 · 表单与录入',
    defaultOpen: false,
    items: [
      { id: 'input', label: 'Input 输入框', aliases: ['数据录入', 'TextField', 'Textarea', 'SearchField', 'forms'] },
      { id: 'input-number', label: 'InputNumber 数字输入', aliases: ['数据录入', 'NumberField'] },
      { id: 'select', label: 'Select 选择器', aliases: ['数据录入', 'Combobox', 'AutoComplete', '自动完成', 'RemoteMultiSelect'], aliasHint: '含 Combobox / 替代 AutoComplete' },
      { id: 'cascader', label: 'Cascader 级联选择', aliases: ['数据录入'] },
      { id: 'tree-select', label: 'TreeSelect 树选择', aliases: ['数据录入'] },
      { id: 'checkbox', label: 'Checkbox 多选框', aliases: ['数据录入', 'SelectionCard'] },
      { id: 'radio', label: 'Radio 单选框', aliases: ['数据录入', 'RadioGroup'] },
      { id: 'switch', label: 'Switch 开关', aliases: ['数据录入'] },
      { id: 'slider', label: 'Slider 滑动输入条', aliases: ['数据录入', 'RangeSlider'] },
      { id: 'rate', label: 'Rate 评分', aliases: ['数据录入'] },
      { id: 'date-picker', label: 'DatePicker 日期选择', aliases: ['数据录入', 'DateField', 'DateRangePicker', 'advanced-forms'] },
      { id: 'time-picker', label: 'TimePicker 时间选择', aliases: ['数据录入'] },
      { id: 'color-picker', label: 'ColorPicker 颜色选择', aliases: ['数据录入'] },
      { id: 'mentions', label: 'Mentions 提及', aliases: ['数据录入'] },
      { id: 'transfer', label: 'Transfer 穿梭框', aliases: ['数据录入'] },
      { id: 'upload', label: 'Upload 上传', aliases: ['数据录入'] },
    ],
  },
  {
    id: 'comp-display',
    tier: 'components',
    label: '02 · 数据展示',
    defaultOpen: false,
    items: [
      { id: 'table', label: 'Table 表格', aliases: ['数据展示', 'DataTable', 'advanced-data'] },
      { id: 'list', label: 'List 列表', aliases: ['数据展示'] },
      { id: 'listy', label: 'Listy 虚拟列表', aliases: ['数据展示', 'VirtualList'] },
      { id: 'tree', label: 'Tree 树形控件', aliases: ['数据展示'] },
      { id: 'descriptions', label: 'Descriptions 描述列表', aliases: ['数据展示', 'KeyValue'] },
      { id: 'collapse', label: 'Collapse 折叠面板', aliases: ['数据展示', 'Disclosure', 'disclosure'] },
      { id: 'badge', label: 'Badge 徽标', aliases: ['数据展示', 'CountBadge'] },
      { id: 'tag', label: 'Tag 标签', aliases: ['数据展示', 'TagInput', 'tag-input'] },
      { id: 'avatar', label: 'Avatar 头像', aliases: ['数据展示'] },
      { id: 'calendar', label: 'Calendar 日历', aliases: ['数据展示'] },
      { id: 'carousel', label: 'Carousel 走马灯', aliases: ['数据展示'] },
      { id: 'image', label: 'Image 图片', aliases: ['数据展示', 'MediaCard', 'MediaViewer', 'media'] },
      { id: 'qr-code', label: 'QRCode 二维码', aliases: ['数据展示'] },
      { id: 'timeline', label: 'EventTimeline 时间轴', aliases: ['数据展示', 'Timeline'] },
      { id: 'empty', label: 'Empty 空状态', aliases: ['数据展示', 'EmptyState'] },
    ],
  },
  {
    id: 'comp-feedback',
    tier: 'components',
    label: '02 · 浮层与反馈',
    defaultOpen: false,
    items: [
      { id: 'modal', label: 'Modal 对话框', aliases: ['反馈', 'Dialog', 'ConfirmDialog', 'overlays'] },
      { id: 'drawer', label: 'Drawer 抽屉', aliases: ['反馈'] },
      { id: 'popover', label: 'Popover 气泡卡片', aliases: ['数据展示', 'Popconfirm', '气泡确认框'], aliasHint: '替代 Popconfirm' },
      { id: 'tooltip', label: 'Tooltip 文字提示', aliases: ['数据展示'] },
      { id: 'alert', label: 'Alert 警告提示', aliases: ['反馈', 'Notice', 'Toast', 'Message', 'Notification', '全局提示', '通知提醒框', 'feedback'], aliasHint: '含 Notice/Toast · 替代 Message/Notification' },
      { id: 'progress', label: 'Progress 进度条', aliases: ['反馈'] },
      { id: 'skeleton', label: 'Skeleton 骨架屏', aliases: ['反馈'] },
      { id: 'spin', label: 'Spin 加载中', aliases: ['反馈'] },
      { id: 'result', label: 'Result 结果', aliases: ['反馈'] },
      { id: 'watermark', label: 'Watermark 水印', aliases: ['反馈'] },
      { id: 'tour', label: 'Tour 漫游式引导', aliases: ['数据展示'] },
    ],
  },
  {
    id: 'modules',
    tier: 'modules',
    label: '03 · 领域套件',
    defaultOpen: true,
    items: [
      { id: 'agent-chat', label: '聊天消息与记录', aliases: ['ChatThread', 'ChatCard', 'RichText', 'rich-text'] },
      { id: 'monitoring', label: '健康监控与时间轴', aliases: ['StatusTimeline', 'StatusTimelineList', 'TimelineLegend', 'TrendChart', 'StackedBar'] },
      { id: 'metric-comparison', label: '指标比较与统计', aliases: ['Statistic', '统计数值', 'Metric'] },
    ],
  },
  {
    id: 'recipe-layout',
    tier: 'recipes',
    label: '04 · 配方 · 布局与阅读',
    defaultOpen: false,
    items: [
      { id: 'editorial-layout', label: '编辑布局', isRecipe: true },
      { id: 'object-reading', label: '工作空间对象阅读', isRecipe: true },
      { id: 'resident-tree', label: '常驻树与画布', isRecipe: true },
      { id: 'patterns', label: '场景与交互指南', isRecipe: true },
    ],
  },
  {
    id: 'recipe-forms',
    tier: 'recipes',
    label: '04 · 配方 · 表单与筛选',
    defaultOpen: false,
    items: [
      { id: 'form-workflow', label: '表单流程', aliases: ['Form', '表单', 'Fieldset', 'ErrorSummary'], aliasHint: '替代 Form 壳层', isRecipe: true },
      { id: 'form-integration', label: '表单接入与数据反馈', isRecipe: true },
      { id: 'list-filter-bar', label: '列表筛选栏', aliases: ['ListFilterBar'], isRecipe: true },
      { id: 'date-range-filter', label: '日期筛选组合', isRecipe: true },
      { id: 'single-search', label: '单输入搜索', isRecipe: true },
      { id: 'compact-filters', label: '紧凑与大量筛选', isRecipe: true },
      { id: 'compact-selection', label: '紧凑选择与保存', isRecipe: true },
      { id: 'checkbox-rows', label: '侧栏双行多选', isRecipe: true },
    ],
  },
  {
    id: 'recipe-settings',
    tier: 'recipes',
    label: '04 · 配方 · 设置工作台',
    defaultOpen: false,
    items: [
      { id: 'settings-composition', label: '设置页组合', isRecipe: true },
      { id: 'settings-dialog', label: '设置导航弹窗', aliases: ['SettingsNavigation'], isRecipe: true },
      { id: 'template-settings', label: '模板驱动设置', aliases: ['MappingEditor'], isRecipe: true },
      { id: 'parameter-config', label: '参数与生成预览', isRecipe: true },
      { id: 'automation-settings', label: '周期自动化设置', isRecipe: true },
    ],
  },
  {
    id: 'recipe-business',
    tier: 'recipes',
    label: '04 · 配方 · 业务与观测',
    defaultOpen: false,
    items: [
      { id: 'compact-account', label: '紧凑账号与凭证', isRecipe: true },
      { id: 'subscriptions', label: '订阅管理示例', isRecipe: true },
      { id: 'tray-usage', label: '托盘用量组合', isRecipe: true },
      { id: 'list-card-recipes', label: '列表分类与只读归属', isRecipe: true },
      { id: 'periodic-report', label: '周期报告与跨日来源', isRecipe: true },
      { id: 'object-lifecycle', label: '对象生命周期与观测', isRecipe: true },
      { id: 'personal-notifications', label: '个人事件通知', isRecipe: true },
      { id: 'async-snapshot-recipes', label: '异步快照与模块加载', isRecipe: true },
    ],
  },
];

export function filterSidebarGroups(query: string): FilteredSidebarGroup[] {
  const trimmed = query.trim();
  const terms = trimmed.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => terms.every(term => text.toLocaleLowerCase().includes(term));

  return sidebarGroups
    .map(group => {
      const items: FilteredSidebarItem[] = group.items.flatMap(entry => {
        const primaryText = `${group.label} ${entry.id} ${entry.label}`;
        const aliasText = entry.aliases?.join(' ') ?? '';
        const primaryMatch = !terms.length || matches(primaryText);
        const aliasMatch = !!terms.length && !primaryMatch && !!aliasText && matches(`${primaryText} ${aliasText}`);

        if (primaryMatch || aliasMatch) {
          return [{
            id: entry.id,
            label: entry.label,
            href: `#${entry.id}`,
            aliasHint: aliasMatch ? entry.aliasHint : undefined,
            isRecipe: entry.isRecipe,
          }];
        }
        return [];
      });
      return { id: group.id, tier: group.tier, label: group.label, defaultOpen: group.defaultOpen, items };
    })
    .filter(group => group.items.length > 0);
}

export function toNavGroups(groups: readonly FilteredSidebarGroup[]): NavGroup[] {
  return groups.map(group => ({ label: group.label, items: group.items }));
}

export function findGroupIdForSection(sectionId: string): string | undefined {
  for (const group of sidebarGroups) {
    if (group.items.some(item => item.id === sectionId)) return group.id;
  }
  return undefined;
}
