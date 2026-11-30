import { useState } from 'react';
import { Badge, Descriptions, KeyValue, SegmentedControl, Stack, Text } from '../components';

type Scenario = 'complete' | 'partial';

export function DescriptionsGallery() {
  const [scenario, setScenario] = useState<Scenario>('complete');
  const isComplete = scenario === 'complete';

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="数据完整性场景"
          size="compact"
          items={[
            { value: 'complete', label: '完整数据' },
            { value: 'partial', label: '含未采集字段（—）' },
          ]}
          value={scenario}
          onValueChange={value => setScenario(value as Scenario)}
        />
        <Badge tone={isComplete ? 'success' : 'warning'}>
          {isComplete ? '字段齐全' : '部分字段未采集'}
        </Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">DESCRIPTIONS · 区块级只读概要</span>
            </div>
            <Descriptions
              title="发布实例概要"
              items={[
                { label: '当前状态', value: <Badge tone={isComplete ? 'success' : 'warning'}>{isComplete ? '可调度' : '初始化中'}</Badge> },
                { label: '节点数量', value: <Text numeric>{isComplete ? '12' : '—'}</Text> },
                { label: '可用区', value: <Text variant="code">ap-east-1a</Text> },
                { label: '最近构建', value: isComplete ? '2026-11-29 14:32（UTC+8）' : '—' },
                { label: '镜像标识', value: <Text variant="code">{isComplete ? 'rhine-web:0.18.1-sha9648a5f' : '—'}</Text> },
              ]}
            />
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">KEY VALUE · 侧栏/检查器紧凑键值</span>
              </div>
              <KeyValue
                items={[
                  { key: 'owner', label: '负责人', value: '林可' },
                  { key: 'quota', label: '日均配额', value: isComplete ? '1,280,000 tokens' : null },
                  { key: 'latency', label: 'P95 延迟', value: isComplete ? '1.84 s' : undefined },
                  { key: 'endpoint', label: '配置路径', value: <Text variant="code">~/.rhine/workspace.json</Text> },
                ]}
              />
              <Text variant="caption" tone="muted">
                KeyValue 对 null / undefined 自动回退为「—」，不会把未采集数据伪装成 0 或空白。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">Descriptions 与 KeyValue 对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用位置与结构</th></tr>
            </thead>
            <tbody>
              <tr><td>Descriptions</td><td>带独立章节标题的对象详情页，基于语义 &lt;dl&gt; 网格</td></tr>
              <tr><td>KeyValue</td><td>无额外外框，适合侧栏检查器、弹窗摘要或表格展开行</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">排版与空值契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>规则</th><th>实现要求</th></tr>
            </thead>
            <tbody>
              <tr><td>未采集空值</td><td>统一显示「—」，不替换为 0、N/A 或空字符串</td></tr>
              <tr><td>等宽与对齐</td><td>路径、哈希与代码使用 variant="code"，数值使用 numeric</td></tr>
              <tr><td>只读边界</td><td>仅展示事实属性，不在描述单元格内堆叠复杂可编辑表单</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
