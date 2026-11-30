import { useState } from 'react';
import { Badge, Button, Checkbox, Inline, SegmentedControl, Stack, Text } from '../components';

type MetricKey = 'tokens' | 'requests' | 'latency' | 'cost';
type SegmentedSize = 'default' | 'control' | 'compact';

const metricData: Record<MetricKey, { title: string; value: string; unit: string; delta: string; note: string }> = {
  tokens: { title: 'Token 消耗', value: '1,428,600', unit: 'tokens', delta: '+6.4% 较昨日', note: '按自然日（UTC+8）汇总，不含未结算流式片段。' },
  requests: { title: '有效请求', value: '12,840', unit: '次', delta: '成功率 99.4%', note: '仅统计已返回终态的请求，超时未决单独归类。' },
  latency: { title: '响应延迟 P95', value: '1.84', unit: 's', delta: '-120ms 较昨日', note: '包含首字与完整响应窗口，不含本地网络抖动。' },
  cost: { title: '预估费用', value: '—', unit: 'USD', delta: '暂不可用', note: '当前演示账号未开启账单估算。' },
};

const metricItems = [
  { value: 'tokens', label: 'Token' },
  { value: 'requests', label: '请求数' },
  { value: 'latency', label: '延迟 P95' },
  { value: 'cost', label: '费用', disabled: true },
];

export function SegmentedGallery() {
  const [metric, setMetric] = useState<MetricKey>('tokens');
  const [size, setSize] = useState<SegmentedSize>('default');
  const [fullWidth, setFullWidth] = useState(false);
  const [range, setRange] = useState('7d');
  const [viewMode, setViewMode] = useState('list');
  const active = metricData[metric];

  return (
    <section id="segmented" className="ds-segmented-page">
      <div className="ds-hero">
        <div>
          <p className="ds-kicker">02 / 导航与切换</p>
          <h1>Segmented 分段控制器</h1>
          <p>用于 2–4 个互斥视图或统计口径的即时切换，基于原生 radio 实现；不是页面导航，多选项请改用 Tabs 或 Select。</p>
        </div>
      </div>

      <div className="ds-stage">
        <div className="ds-stage__head">
          <span className="ds-stage__kicker">02.1 / 实时交互舞台</span>
          <span className="ds-caption">背景与文字 120ms 过渡 · 方向键自动跳过禁用项</span>
        </div>

        <div className="ds-config-bar">
          <SegmentedControl
            label="预览尺寸"
            size="compact"
            items={[
              { value: 'default', label: 'default 默认' },
              { value: 'control', label: 'control 等高按钮' },
              { value: 'compact', label: 'compact 紧凑' },
            ]}
            value={size}
            onValueChange={value => setSize(value as SegmentedSize)}
          />
          <Checkbox
            label="撑满整栏宽度（fullWidth）"
            checked={fullWidth}
            onChange={event => setFullWidth(event.target.checked)}
          />
        </div>

        <div className="ds-segmented-columns">
          <div className="ds-segmented-main">
            <Stack gap={4}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">LIVE DEMO · 指标口径切换</span>
                <Badge tone="neutral">size="{size}"</Badge>
              </div>
              <SegmentedControl
                label="展示指标"
                items={metricItems}
                value={metric}
                onValueChange={value => setMetric(value as MetricKey)}
                size={size}
                fullWidth={fullWidth}
              />
              <div className="ds-segmented-readout">
                <span className="ds-segmented-readout__label">{active.title}</span>
                <div className="ds-segmented-readout__value">
                  <strong>{active.value}</strong>
                  <span>{active.unit}</span>
                  <Badge tone="success">{active.delta}</Badge>
                </div>
                <Text variant="caption" tone="muted">{active.note}</Text>
              </div>
            </Stack>
          </div>

          <div className="ds-segmented-variants">
            <div className="ds-segmented-variant">
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">SIZE = CONTROL · 与标准按钮并排对齐</span>
              </div>
              <Inline gap={2}>
                <SegmentedControl
                  label="时间窗口"
                  size="control"
                  items={[
                    { value: '24h', label: '24 小时' },
                    { value: '7d', label: '7 天' },
                    { value: '30d', label: '30 天' },
                  ]}
                  value={range}
                  onValueChange={setRange}
                />
                <Button variant="secondary">导出</Button>
              </Inline>
            </div>

            <div className="ds-segmented-variant">
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">SIZE = COMPACT · 32px 可见 / 44px 命中</span>
              </div>
              <SegmentedControl
                label="视图形态"
                size="compact"
                fullWidth
                items={[
                  { value: 'list', label: '列表' },
                  { value: 'grid', label: '网格' },
                  { value: 'table', label: '表格' },
                ]}
                value={viewMode}
                onValueChange={setViewMode}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">尺寸与属性对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>属性 / 变体</th><th>规格说明</th></tr>
            </thead>
            <tbody>
              <tr><td>size="default"</td><td>常规高度，适用于工作区独立视角切换</td></tr>
              <tr><td>size="control"</td><td>至少 44px 可见面，与标准 Button / Select 同行等高</td></tr>
              <tr><td>size="compact"</td><td>32px 可见面 + 上下透明热区，仍保持 44px 触控命中</td></tr>
              <tr><td>fullWidth</td><td>选项均分撑满父容器宽度，适配窄侧栏或抽屉</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">选型与交互边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>场景</th><th>推荐做法</th></tr>
            </thead>
            <tbody>
              <tr><td>2–4 个互斥口径</td><td>使用 SegmentedControl，原生 radio 方向键切换</td></tr>
              <tr><td>带面板内容或 5+ 项</td><td>改用 Tabs 或 Select，避免分段器换行拥挤</td></tr>
              <tr><td>页面跳转</td><td>使用 SideNav / NavigationMenu，分段器不是导航</td></tr>
              <tr><td>动效克制</td><td>120ms 背景与文字过渡，不拖动滑块避免缩放错位</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
