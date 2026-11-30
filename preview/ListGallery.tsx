import { useState } from 'react';
import { Badge, EmptyState, List, SegmentedControl, Stack, Text } from '../components';

type ListMode = 'detailed' | 'compact' | 'empty';

const detailedItems = [
  { id: 'res-1', title: '核心视觉变量表（tokens.css）', description: '只读规范源 · 最近更新 2026-11-28' },
  { id: 'res-2', title: '桌面端组件契约清单', description: '包含键盘焦点、浮层边界与密度验收项' },
  { id: 'res-3', title: '发布构建校验脚本', description: '自动校验产物 CSS 完整性与包导出声明' },
];

const compactItems = [
  { id: 'c-1', title: '研究工作区 · ap-east-1' },
  { id: 'c-2', title: '协作工作区 · us-west-2' },
  { id: 'c-3', title: '归档镜像库 · eu-central-1' },
];

export function ListGallery() {
  const [mode, setMode] = useState<ListMode>('detailed');
  const items = mode === 'detailed' ? detailedItems : mode === 'compact' ? compactItems : [];

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="列表数据形态"
          size="compact"
          items={[
            { value: 'detailed', label: '带摘要说明' },
            { value: 'compact', label: '仅标题紧凑' },
            { value: 'empty', label: '空列表回退' },
          ]}
          value={mode}
          onValueChange={value => setMode(value as ListMode)}
        />
        <Badge tone={items.length ? 'neutral' : 'warning'}>{items.length} 条记录</Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">LIST · 轻量只读资源列表</span>
            </div>
            {items.length > 0 ? (
              <List label="工作区资源列表" items={items} />
            ) : (
              <EmptyState
                title="暂无可展示资源"
                description="当列表数据为空时，使用 EmptyState 明确说明原因与下一步动作，避免留白。"
              />
            )}
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={2}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">SCALING GUIDANCE · 列表家族升级路径</span>
              </div>
              <Text variant="body">
                List 保持最小语义结构（&lt;ul&gt; + 标题/可选摘要），适用于 3–20 条轻量只读条目。
              </Text>
              <Text variant="caption" tone="muted">
                需要多列对比、排序或勾选时，请前往 <a href="#table">Table 表格</a>；数据量达到百行以上且需要视窗裁剪时，请前往 <a href="#listy">Listy 虚拟列表</a>。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">列表家族选型对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用规模与职责</th></tr>
            </thead>
            <tbody>
              <tr><td>List</td><td>轻量只读条目（标题 + 可选摘要），无表头与多列负担</td></tr>
              <tr><td>VirtualList</td><td>长列表窗口化渲染，保持行内输入焦点与草稿稳定</td></tr>
              <tr><td>DataTable</td><td>结构化多列数据，支持排序、单/多选、展开详情与固定列</td></tr>
              <tr><td>Descriptions</td><td>单个对象的键值对详情，而非多个同构对象的集合</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">语义与结构契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>属性</th><th>契约说明</th></tr>
            </thead>
            <tbody>
              <tr><td>label</td><td>映射为 &lt;ul aria-label&gt;，辅助技术可直接读出列表主题</td></tr>
              <tr><td>items[].id</td><td>稳定唯一主键，用于 React 协调与增量更新</td></tr>
              <tr><td>空列表处理</td><td>List 本身不内置空态文案，空数据时由宿主显式渲染 EmptyState</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
