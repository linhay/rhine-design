import { useState } from 'react';
import { Badge, Button, CountBadge, Inline, SegmentedControl, Stack, Text, type Tone } from '../components';

const statusSamples: readonly { tone: Tone; label: string; context: string; detail: string }[] = [
  { tone: 'neutral', label: '排队中', context: '索引重建', detail: '等待空闲工作节点，尚未开始处理' },
  { tone: 'success', label: '运行正常', context: '主数据库', detail: '最近健康检查 14:32 · 延迟 18ms' },
  { tone: 'warning', label: '接近配额', context: '存储空间', detail: '已使用 86%，建议本周清理历史快照' },
  { tone: 'error', label: '同步失败', context: '远端镜像', detail: '上游凭证已过期，需重新授权' },
];

export function BadgeGallery() {
  const [count, setCount] = useState(8);
  const [activeTone, setActiveTone] = useState<'all' | Tone>('all');

  const visibleSamples = activeTone === 'all'
    ? statusSamples
    : statusSamples.filter(item => item.tone === activeTone);

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="按语义筛选徽标"
          size="compact"
          items={[
            { value: 'all', label: '全部语义' },
            { value: 'neutral', label: 'neutral' },
            { value: 'success', label: 'success' },
            { value: 'warning', label: 'warning' },
            { value: 'error', label: 'error' },
          ]}
          value={activeTone}
          onValueChange={value => setActiveTone(value as 'all' | Tone)}
        />
        <Inline gap={2}>
          {[0, 8, 42, 128].map(preset => (
            <Button
              key={preset}
              variant={count === preset ? 'primary' : 'quiet'}
              onClick={() => setCount(preset)}
            >
              未读 {preset}
            </Button>
          ))}
        </Inline>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">BADGE · 语义状态徽标</span>
              <Badge tone="neutral">{visibleSamples.length} 项</Badge>
            </div>
            <div className="ds-type-scale">
              {visibleSamples.map(item => (
                <div className="ds-type-row" key={item.tone}>
                  <div>
                    <Badge tone={item.tone}>{item.label}</Badge>
                  </div>
                  <div>
                    <Text variant="label">{item.context}</Text>
                    <Text variant="caption" tone="muted">{item.detail}</Text>
                  </div>
                </div>
              ))}
            </div>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">COUNT BADGE · 数值计数与 99+ 截断</span>
                <Badge tone={count > 99 ? 'warning' : 'neutral'}>原始值：{count}</Badge>
              </div>
              <Inline gap={4}>
                <CountBadge count={count} label="条未读">
                  <Button variant="secondary">收件箱</Button>
                </CountBadge>
                <CountBadge count={count} label="项待审">
                  <Button variant="quiet">审核队列</Button>
                </CountBadge>
              </Inline>
              <Text variant="caption" tone="muted">
                超过 99 时视觉显示「99+」，同时通过 title 与 aria-label 保留完整数字（当前：{count} 条未读）。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">语义色板对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>tone</th><th>含义</th><th>典型文案</th></tr>
            </thead>
            <tbody>
              <tr><td>neutral</td><td>默认、排队或只读属性</td><td>排队中 / 草稿 / 只读</td></tr>
              <tr><td>success</td><td>完成、在线或校验通过</td><td>已完成 / 运行正常</td></tr>
              <tr><td>warning</td><td>需关注但尚未阻断</td><td>接近配额 / 待确认</td></tr>
              <tr><td>error</td><td>失败、异常或阻断项</td><td>操作失败 / 凭证过期</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">Badge 与 Tag 选型边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>职责边界</th></tr>
            </thead>
            <tbody>
              <tr><td>Badge</td><td>只读状态结论，颜色仅作增强，文字必须自明</td></tr>
              <tr><td>CountBadge</td><td>附着于入口旁的未读/待处理计数，自动 99+ 截断</td></tr>
              <tr><td>Tag / TagInput</td><td>可增删或筛选的对象分类标签，不用于状态告警</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
