import { useState } from 'react';
import { Badge, Button, EventTimeline, Inline, SegmentedControl, Stack, Text } from '../components';

type Order = 'desc' | 'asc';

interface DemoEvent {
  id: string;
  time: string;
  title: string;
}

const baseEvents: readonly DemoEvent[] = [
  { id: '1', time: '09:30', title: '创建发布候选包 v0.18.1' },
  { id: '2', time: '10:15', title: '通过 TypeScript 编译与 1,056 项单测' },
  { id: '3', time: '11:04', title: '完成 Trusted OIDC 校验并发布至 npm' },
  { id: '4', time: '14:20', title: '同步展台预览文档与版本记录' },
];

export function EventTimelineGallery() {
  const [order, setOrder] = useState<Order>('desc');
  const [events, setEvents] = useState<readonly DemoEvent[]>(baseEvents);

  const displayItems = order === 'desc' ? [...events].reverse() : events;

  const appendEvent = () => {
    const nextIndex = events.length + 1;
    const minute = String(20 + nextIndex * 4).padStart(2, '0');
    setEvents(current => [
      ...current,
      { id: String(nextIndex), time: `14:${minute}`, title: `记录本地巡检快照 #${nextIndex}` },
    ]);
  };

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="时间轴排列顺序"
          size="compact"
          items={[
            { value: 'desc', label: '最新在前' },
            { value: 'asc', label: '时间正序' },
          ]}
          value={order}
          onValueChange={value => setOrder(value as Order)}
        />
        <Inline gap={2}>
          <Button variant="secondary" onClick={appendEvent}>追加演示事件</Button>
          {events.length > baseEvents.length && (
            <Button variant="quiet" onClick={() => setEvents(baseEvents)}>重置</Button>
          )}
          <Badge tone="neutral">{events.length} 条事件</Badge>
        </Inline>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">EVENT TIMELINE · 离散事件记录</span>
              <Badge tone="neutral">{order === 'desc' ? '倒序（最新优先）' : '正序（过程回放）'}</Badge>
            </div>
            <EventTimeline label="发布审计事件" items={displayItems} />
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={2}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">WHEN TO USE STATUS TIMELINE · 连续监控区分</span>
              </div>
              <Text variant="body">
                EventTimeline 使用有序列表（&lt;ol&gt; + &lt;time&gt;）表达离散的审计、变更或审批节点。
              </Text>
              <Text variant="caption" tone="muted">
                如果需要展示按小时/按天切分的连续健康度状态条与可用率统计，请前往 <a href="#monitoring">健康监控与时间轴（StatusTimeline）</a>。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">时间轴组件分工</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用数据模型</th></tr>
            </thead>
            <tbody>
              <tr><td>EventTimeline</td><td>离散时间点 + 事件摘要（发布流水、审批日志、变更记录）</td></tr>
              <tr><td>StatusTimeline</td><td>连续时间片状态分布（服务健康监控、任务巡检窗口）</td></tr>
              <tr><td>Steps</td><td>线性流程步骤进度，而非已发生的历史事实记录</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">时间格式与语义契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>规则</th><th>实现要求</th></tr>
            </thead>
            <tbody>
              <tr><td>语义标签</td><td>基于 &lt;ol aria-label&gt; 与 &lt;time&gt;，保持时间顺序可读性</td></tr>
              <tr><td>顺序一致</td><td>同一列表内明确采用「最新在前」或「正序」，不混排</td></tr>
              <tr><td>时间精度</td><td>跨日事件需补全日期与时区说明，避免仅写相对时间</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
