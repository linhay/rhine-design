import { useState } from 'react';
import { Badge, Column, Columns, Grid, SegmentedControl, Stack, Text } from '../components';

type RatioKey = '16-8' | '12-12' | '8-8-8' | '6-12-6';

const ratioPresets: Record<RatioKey, { label: string; spans: readonly { span: number; name: string }[] }> = {
  '16-8': {
    label: '16 / 8 主副栏',
    spans: [
      { span: 16, name: '主内容区' },
      { span: 8, name: '侧栏检查器' },
    ],
  },
  '12-12': {
    label: '12 / 12 对等双栏',
    spans: [
      { span: 12, name: '左栏' },
      { span: 12, name: '右栏' },
    ],
  },
  '8-8-8': {
    label: '8 / 8 / 8 三列均分',
    spans: [
      { span: 8, name: '第一列' },
      { span: 8, name: '第二列' },
      { span: 8, name: '第三列' },
    ],
  },
  '6-12-6': {
    label: '6 / 12 / 6 三栏工作台',
    spans: [
      { span: 6, name: '目录' },
      { span: 12, name: '画布' },
      { span: 6, name: '属性' },
    ],
  },
};

const gridDemoItems = [
  { id: 'tokens', title: '视觉变量', meta: '14 项' },
  { id: 'actions', title: '动作与图标', meta: '4 项' },
  { id: 'forms', title: '表单录入', meta: '16 项' },
  { id: 'display', title: '数据展示', meta: '15 项' },
];

export function GridGallery() {
  const [ratio, setRatio] = useState<RatioKey>('16-8');
  const [minWidth, setMinWidth] = useState('160');
  const activePreset = ratioPresets[ratio];

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="24 栅格比例预设"
          size="compact"
          items={[
            { value: '16-8', label: '16 / 8' },
            { value: '12-12', label: '12 / 12' },
            { value: '8-8-8', label: '8 / 8 / 8' },
            { value: '6-12-6', label: '6 / 12 / 6' },
          ]}
          value={ratio}
          onValueChange={value => setRatio(value as RatioKey)}
        />
        <SegmentedControl
          label="自适应网格最小列宽"
          size="compact"
          items={[
            { value: '140', label: 'minWidth 140px' },
            { value: '180', label: 'minWidth 180px' },
            { value: '240', label: 'minWidth 240px' },
          ]}
          value={minWidth}
          onValueChange={setMinWidth}
        />
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">COLUMNS / COLUMN · 24 列比例栅格</span>
              <Badge tone="neutral">{activePreset.label}</Badge>
            </div>
            <Columns>
              {activePreset.spans.map((cell, index) => (
                <Column key={`${ratio}-${index}`} span={cell.span}>
                  <div style={{ padding: '12px 14px', border: '1px solid var(--ds-line, var(--rhine-line))', borderRadius: 'var(--rhine-radius-control)' }}>
                    <Text variant="label">{cell.name}</Text>
                    <Text variant="code" tone="muted">{cell.span} / 24</Text>
                  </div>
                </Column>
              ))}
            </Columns>
            <Text variant="caption" tone="muted">
              span 自动钳制在 1–24 整数范围；适合需要精确比例（如主内容 + 侧栏）的页面骨架。
            </Text>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">GRID · 自适应等宽网格</span>
                <Badge tone="neutral">minWidth = {minWidth}px</Badge>
              </div>
              <Grid gap={3} minWidth={Number(minWidth)}>
                {gridDemoItems.map(item => (
                  <div
                    key={item.id}
                    style={{ padding: '10px 12px', border: '1px solid var(--ds-line, var(--rhine-line))', borderRadius: 'var(--rhine-radius-control)' }}
                  >
                    <Text variant="label">{item.title}</Text>
                    <Text variant="caption" tone="muted">{item.meta}</Text>
                  </div>
                ))}
              </Grid>
              <Text variant="caption" tone="muted">
                Grid 按容器宽度自动折列，无需手写媒体查询；minWidth 内部保底 80px 防止列被压扁。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">Columns 与 Grid 对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td>Columns + Column</td><td>24 列比例切分，适合主副栏、三栏工作台等固定比例骨架</td></tr>
              <tr><td>Grid</td><td>按 minWidth 自动换行折列，适合指标卡、缩略图与同构卡片群</td></tr>
              <tr><td>Stack / Inline</td><td>单轴纵向或横向间距排布，不强行对齐二维列轨道</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">属性与边界契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>属性</th><th>行为约束</th></tr>
            </thead>
            <tbody>
              <tr><td>Column span</td><td>默认 24，内部取整并钳制于 [1, 24]</td></tr>
              <tr><td>Grid minWidth</td><td>默认 240px，内部保底 Math.max(80, minWidth)</td></tr>
              <tr><td>Grid gap</td><td>使用标准间距刻度 1 / 2 / 3 / 4 / 6 / 8 / 12</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
