import { useState } from 'react';
import { Badge, Button, Inline, Menu, NavigationMenu, SegmentedControl, Stack, Text } from '../components';

type NavOrientation = 'horizontal' | 'vertical';

export function MenuGallery() {
  const [orientation, setOrientation] = useState<NavOrientation>('horizontal');
  const [currentNav, setCurrentNav] = useState('overview');
  const [sortBy, setSortBy] = useState('updated');
  const [showArchived, setShowArchived] = useState(false);
  const [lastAction, setLastAction] = useState('尚未触发菜单动作');

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="导航菜单方向"
          size="compact"
          items={[
            { value: 'horizontal', label: 'horizontal 横向' },
            { value: 'vertical', label: 'vertical 纵向' },
          ]}
          value={orientation}
          onValueChange={value => setOrientation(value as NavOrientation)}
        />
        <Badge tone="neutral">当前导航：{currentNav}</Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={4}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">NAVIGATION MENU · 页面与子级导航</span>
              <Badge tone="neutral">orientation="{orientation}"</Badge>
            </div>
            <NavigationMenu
              label={orientation === 'horizontal' ? '横向页面导航' : '纵向页面导航'}
              orientation={orientation}
              currentId={currentNav}
              items={[
                { id: 'overview', label: '概览', href: '#menu' },
                {
                  id: 'files',
                  label: '资料库',
                  href: '#menu',
                  children: orientation === 'vertical'
                    ? [
                        { id: 'notes', label: '工作笔记', href: '#menu' },
                        { id: 'specs', label: '接口规范', href: '#menu' },
                      ]
                    : undefined,
                },
                { id: 'members', label: '成员权限', href: '#menu' },
                { id: 'locked', label: '归档区（不可用）', href: '#menu', disabled: true },
              ]}
              onNavigate={(item, event) => {
                event.preventDefault();
                setCurrentNav(item.id);
              }}
            />
            <Text variant="caption" tone="muted">
              横向适合顶部页内分区，纵向支持一层子级展开；禁用项保留占位但不响应点击或回车。
            </Text>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">ACTION MENU · 替代 Dropdown</span>
                <Badge tone="success">排序：{sortBy}</Badge>
              </div>
              <Inline gap={2}>
                <Menu
                  label="工作区操作菜单"
                  trigger={<Button variant="secondary">打开操作菜单</Button>}
                  items={[
                    {
                      type: 'group',
                      id: 'common',
                      label: '常用操作',
                      items: [
                        { id: 'duplicate', label: '创建副本', icon: 'copy', onSelect: () => setLastAction('已触发：创建副本') },
                        { id: 'export', label: '导出配置', disabled: true, disabledReason: '当前角色无导出权限', onSelect: () => setLastAction('导出') },
                      ],
                    },
                    { type: 'separator', id: 'sep-1' },
                    {
                      type: 'radio-group',
                      id: 'sort',
                      label: '列表排序',
                      value: sortBy,
                      onValueChange: value => {
                        setSortBy(value);
                        setLastAction(`排序切换为：${value}`);
                      },
                      items: [
                        { id: 'sort-updated', value: 'updated', label: '按最近更新' },
                        { id: 'sort-name', value: 'name', label: '按名称字母' },
                      ],
                    },
                    { type: 'separator', id: 'sep-2' },
                    {
                      type: 'checkbox',
                      id: 'show-archived',
                      label: '显示已归档条目',
                      checked: showArchived,
                      onCheckedChange: checked => {
                        setShowArchived(checked);
                        setLastAction(checked ? '已开启：显示已归档条目' : '已关闭：隐藏已归档条目');
                      },
                    },
                    { type: 'separator', id: 'sep-3' },
                    { id: 'delete', label: '移除此工作区', danger: true, onSelect: () => setLastAction('已触发危险项：移除此工作区（本地演示）') },
                  ]}
                />
                <Text variant="caption" tone="muted">{lastAction}</Text>
              </Inline>
              <Text variant="caption" tone="muted">
                单选、多选与分组操作统一收敛在 Menu 中；不再推荐单独使用薄封装 Dropdown。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">组件分工对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td>NavigationMenu</td><td>页内横向/纵向链接导航，使用语义链接与 aria-current</td></tr>
              <tr><td>Menu</td><td>浮层动作菜单，支持 group、radio-group、checkbox 与 danger</td></tr>
              <tr><td>SideNav</td><td>应用级多分组侧栏目录，支持折叠分组与搜索过滤</td></tr>
              <tr><td>Dropdown（收敛）</td><td>仅作兼容导出，新页面统一直接使用 Menu</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">交互与无障碍契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>能力</th><th>契约说明</th></tr>
            </thead>
            <tbody>
              <tr><td>disabledReason</td><td>禁用原因通过 aria-describedby 关联，不污染条目可访问名称</td></tr>
              <tr><td>焦点恢复</td><td>关闭浮层自动将焦点归还触发按钮；动态禁用当前项时平滑转移焦点</td></tr>
              <tr><td>单/多选防关闭</td><td>radio-group 与 checkbox 切换时不强制关闭菜单，便于连续调整</td></tr>
              <tr><td>危险操作</td><td>使用 danger 标记并由分隔线隔离，避免与常规项误触</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
