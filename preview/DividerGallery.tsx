import { useState } from 'react';
import { Badge, Button, Checkbox, Divider, Inline, SegmentedControl, Stack, Text, type Spacing } from '../components';

type GapOption = '2' | '4' | '6';

const gapLabels: Record<GapOption, string> = {
  '2': '紧凑 · 8px',
  '4': '常规 · 16px',
  '6': '宽松 · 24px',
};

export function DividerGallery() {
  const [gap, setGap] = useState<GapOption>('4');
  const [showDivider, setShowDivider] = useState(true);
  const [actionHint, setActionHint] = useState('就绪');

  const stackGap = Number(gap) as Spacing;

  return (
    <section id="divider" className="ds-segmented-page">
      <div className="ds-hero">
        <div>
          <p className="ds-kicker">02 / 布局与容器</p>
          <h1>Divider 分割线</h1>
          <p>
            用 1px 语义细线划分同一容器内的逻辑区块。优先靠留白建立层级，仅在信息密度较高、需要明确边界时插入分割线。
          </p>
        </div>
      </div>

      <div className="ds-stage">
        <div className="ds-stage__head">
          <span className="ds-stage__kicker">02.1 / 实时交互舞台</span>
          <span className="ds-caption">1px 语义细线 · 零外边距 · 呼吸感由外层 Stack 统一控制</span>
        </div>

        <div className="ds-config-bar">
          <SegmentedControl
            label="区块间距密度"
            size="compact"
            items={[
              { value: '2', label: '紧凑 8px' },
              { value: '4', label: '常规 16px' },
              { value: '6', label: '宽松 24px' },
            ]}
            value={gap}
            onValueChange={value => setGap(value as GapOption)}
          />
          <Checkbox
            label="显示分割线"
            checked={showDivider}
            onChange={event => setShowDivider(event.target.checked)}
          />
        </div>

        <div className="ds-config-columns">
          <div className="ds-config-scope">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">LIVE DEMO · 同容器三段分区</span>
                <Badge tone="neutral">{gapLabels[gap]}</Badge>
              </div>

              <div className="ds-divider-panel">
                <Stack gap={stackGap}>
                  <Stack gap={1}>
                    <div className="ds-divider-header">
                      <Text as="h3" variant="heading">华东推理集群 · prod-01</Text>
                      <Badge tone="success">运行正常</Badge>
                    </div>
                    <Text variant="caption" tone="muted">
                      承载常规对话与批量校验任务，配置变更实时生效。
                    </Text>
                  </Stack>

                  {showDivider && <Divider />}

                  <div className="ds-divider-metrics">
                    <div className="ds-divider-metric">
                      <span className="ds-divider-metric__label">可用区</span>
                      <span className="ds-divider-metric__value">ap-east-1a</span>
                    </div>
                    <div className="ds-divider-metric">
                      <span className="ds-divider-metric__label">P95 延迟</span>
                      <span className="ds-divider-metric__value">1.42 s</span>
                    </div>
                    <div className="ds-divider-metric">
                      <span className="ds-divider-metric__label">当前并发</span>
                      <span className="ds-divider-metric__value">36 / 64</span>
                    </div>
                  </div>

                  {showDivider && <Divider />}

                  <div className="ds-divider-actions">
                    <Inline gap={2}>
                      <Button variant="secondary" onClick={() => setActionHint('已刷新指标')}>
                        刷新指标
                      </Button>
                      <Button variant="quiet" onClick={() => setActionHint('已导出快照')}>
                        导出快照
                      </Button>
                    </Inline>
                    <Text as="span" variant="caption" tone="muted">{actionHint}</Text>
                  </div>
                </Stack>
              </div>
            </Stack>
          </div>

          <div className="ds-config-compare">
            <div className="ds-config-compare__item">
              <Stack gap={3}>
                <div className="ds-config-scope__head">
                  <span className="ds-config-scope__tag">DO · 异构区块之间用单条细线</span>
                  <Badge tone="success">推荐</Badge>
                </div>
                <div className="ds-divider-specimen">
                  <div className="ds-divider-specimen__row">
                    <span>身份概要</span>
                    <span>主标题 + 状态</span>
                  </div>
                  <Divider />
                  <div className="ds-divider-specimen__row">
                    <span>操作区</span>
                    <span>次级按钮组</span>
                  </div>
                </div>
                <Text variant="caption" tone="muted">
                  同一容器内从「信息展示」切到「操作区」时，用 1 条细线明确语义边界。
                </Text>
              </Stack>
            </div>

            <div className="ds-config-compare__item">
              <Stack gap={3}>
                <div className="ds-config-scope__head">
                  <span className="ds-config-scope__tag">DON'T · 已有边框时不再叠线</span>
                  <Badge tone="warning">冗余双线</Badge>
                </div>
                <div className="ds-divider-specimen">
                  <div className="ds-divider-specimen__box">已带边框的独立区块 A</div>
                  <Divider />
                  <div className="ds-divider-specimen__box">已带边框的独立区块 B</div>
                </div>
                <Text variant="caption" tone="muted">
                  相邻模块本身已有外框、底色差或大留白时，直接用间距分开即可。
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
              <tr><td>线宽与边距</td><td>1px · margin: 0</td><td>自身不带外边距，上下间距交给外层 Stack</td></tr>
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
              <tr><td>会话日期分隔</td><td>聊天流带日期文字的分隔线使用领域套件 DayDivider</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
