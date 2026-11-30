import { useState } from 'react';
import { Badge, Button, Checkbox, Divider, Inline, KeyValue, SegmentedControl, Stack, Text, type Spacing } from '../components';

type GapOption = '2' | '4' | '6';

const gapLabels: Record<GapOption, string> = {
  '2': '紧凑 · 8px',
  '4': '常规 · 16px',
  '6': '宽松 · 24px',
};

export function DividerGallery() {
  const [gap, setGap] = useState<GapOption>('4');
  const [showDivider, setShowDivider] = useState(true);
  const [actionHint, setActionHint] = useState('未触发快捷操作');

  const stackGap = Number(gap) as Spacing;

  return (
    <section id="divider" className="ds-segmented-page">
      <div className="ds-hero">
        <div>
          <p className="ds-kicker">02 / 布局与容器</p>
          <h1>Divider 分割线</h1>
          <p>
            使用 1px 语义细线（--rhine-line）划分同容器内的逻辑区块；优先通过留白建立层级，仅在信息密度较高、需要明确边界时插入分割线。
          </p>
        </div>
      </div>

      <div className="ds-stage">
        <div className="ds-stage__head">
          <span className="ds-stage__kicker">02.1 / 实时交互舞台</span>
          <span className="ds-caption">原生 &lt;hr className="rhine-divider" /&gt; · 零默认外边距 · 间距由 Stack 统一控制</span>
        </div>

        <div className="ds-config-bar">
          <SegmentedControl
            label="区块间距密度"
            size="compact"
            items={[
              { value: '2', label: 'gap={2} 8px' },
              { value: '4', label: 'gap={4} 16px' },
              { value: '6', label: 'gap={6} 24px' },
            ]}
            value={gap}
            onValueChange={value => setGap(value as GapOption)}
          />
          <Checkbox
            label="显示分割线（对照纯留白与细线边界）"
            checked={showDivider}
            onChange={event => setShowDivider(event.target.checked)}
          />
        </div>

        <div className="ds-config-columns">
          <div className="ds-config-scope">
            <Stack gap={stackGap}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">LIVE DEMO · 同容器内分区</span>
                <Badge tone="neutral">{gapLabels[gap]}</Badge>
              </div>

              <Stack gap={2}>
                <Inline gap={2}>
                  <Text as="h3" variant="heading">华东推理集群 · prod-01</Text>
                  <Badge tone="success">运行正常</Badge>
                </Inline>
                <Text variant="caption" tone="muted">
                  负责常规对话与批量校验任务，配置变更实时生效。
                </Text>
              </Stack>

              {showDivider && <Divider />}

              <KeyValue
                items={[
                  { key: 'region', label: '可用区', value: <Text variant="code">ap-east-1a</Text> },
                  { key: 'latency', label: 'P95 延迟', value: <Text numeric>1.42 s</Text> },
                  { key: 'quota', label: '当前并发', value: <Text numeric>36 / 64</Text> },
                ]}
              />

              {showDivider && <Divider />}

              <Stack gap={2}>
                <Inline gap={2}>
                  <Button variant="secondary" onClick={() => setActionHint('已触发：刷新运行指标（本地演示）')}>
                    刷新指标
                  </Button>
                  <Button variant="quiet" onClick={() => setActionHint('已触发：导出诊断快照（本地演示）')}>
                    导出快照
                  </Button>
                </Inline>
                <Text variant="caption" tone="muted">{actionHint}</Text>
              </Stack>
            </Stack>
          </div>

          <div className="ds-config-compare">
            <div className="ds-config-compare__item">
              <Stack gap={2}>
                <div className="ds-config-scope__head">
                  <span className="ds-config-scope__tag">DO · 适合插入分割线的场景</span>
                </div>
                <Text variant="body">
                  同一容器内串联了不同性质的区块（如「身份概要 / 指标数据 / 操作区」），或在紧凑密度（gap=2 / 3）下仅靠留白不足以区分归属时。
                </Text>
              </Stack>
            </div>

            <div className="ds-config-compare__item">
              <Stack gap={2}>
                <div className="ds-config-scope__head">
                  <span className="ds-config-scope__tag">DON'T · 避免过度画线</span>
                </div>
                <Text variant="body">
                  相邻区块本身已有独立边框或底色差异、表格/列表每行已自带底边，或处于 24px 以上大留白页面时，不要再叠放 Divider，避免出现双线噪音。
                </Text>
              </Stack>
            </div>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">实现与视觉变量</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>项目</th><th>值</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>语义元素</td><td>&lt;hr className="rhine-divider" /&gt;</td><td>原生主题分隔线，无额外包裹节点</td></tr>
              <tr><td>线条变量</td><td>var(--rhine-line)</td><td>自动跟随浅色、石墨夜间与自定义主题切换</td></tr>
              <tr><td>线宽与边距</td><td>1px · margin: 0</td><td>自身不带外边距，上下呼吸感完全交给外层 Stack</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">布局配合与选型边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>场景</th><th>推荐做法</th></tr>
            </thead>
            <tbody>
              <tr><td>垂直区块分隔</td><td>直接放入 Stack 子项，通过 gap 统一控制上下留白</td></tr>
              <tr><td>可调双栏分隔</td><td>使用 <a href="#splitter">Splitter 分隔面板</a>，不强行旋转 Divider</td></tr>
              <tr><td>会话日期分隔</td><td>聊天流带日期文字的分隔线请使用领域套件 DayDivider</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
