import { useState } from 'react';
import { Badge, Button, Checkbox, Collapse, Disclosure, Inline, Stack, Text, TextField } from '../components';

export function CollapseGallery() {
  const [accordion, setAccordion] = useState(false);
  const [lazyMount, setLazyMount] = useState(true);
  const [draftA, setDraftA] = useState('第一组草稿');
  const [draftB, setDraftB] = useState('第二组草稿');
  const [disclosureDraft, setDisclosureDraft] = useState('首次展开后挂载并保留此草稿');
  const [disclosureOpen, setDisclosureOpen] = useState(false);

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <Inline gap={4}>
          <Checkbox
            label="手风琴模式（accordion）"
            checked={accordion}
            onChange={event => setAccordion(event.target.checked)}
          />
          <Checkbox
            label="Disclosure 延迟挂载（lazyMount）"
            checked={lazyMount}
            onChange={event => setLazyMount(event.target.checked)}
          />
        </Inline>
        <Badge tone="neutral">{accordion ? '单组展开' : '允许多组展开'}</Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">COLLAPSE · 分组折叠面板</span>
            </div>
            <Collapse
              label="动态折叠"
              accordion={accordion}
              items={[
                {
                  id: 'a',
                  title: '第一组 · 连接参数',
                  content: (
                    <Stack gap={2}>
                      <TextField label="第一组草稿" value={draftA} onChange={event => setDraftA(event.target.value)} />
                      <Inline gap={2}>
                        <Button variant="secondary" onClick={() => setAccordion(current => !current)}>
                          {accordion ? '允许多组展开' : '进入单组模式'}
                        </Button>
                      </Inline>
                    </Stack>
                  ),
                },
                {
                  id: 'b',
                  title: '第二组 · 重试策略',
                  content: (
                    <Stack gap={2}>
                      <TextField label="第二组草稿" value={draftB} onChange={event => setDraftB(event.target.value)} />
                      <Text variant="caption" tone="muted">
                        切换为手风琴模式时，若焦点位于当前面板内，会优先保留当前面板。
                      </Text>
                    </Stack>
                  ),
                },
              ]}
            />
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">DISCLOSURE · 单项富摘要展开</span>
                <Badge tone={disclosureOpen ? 'success' : 'neutral'}>
                  {disclosureOpen ? '已展开' : '已收起'}
                </Badge>
              </div>
              <Disclosure
                title="高级排障日志"
                ariaLabel="高级排障日志（3 条警告）"
                open={disclosureOpen}
                onOpenChange={setDisclosureOpen}
                lazyMount={lazyMount}
                summary={
                  <Inline gap={2}>
                    <Text variant="label">高级排障日志</Text>
                    <Badge tone="warning">3 条警告</Badge>
                  </Inline>
                }
              >
                <Stack gap={2}>
                  <TextField
                    label="排查备注"
                    value={disclosureDraft}
                    onChange={event => setDisclosureDraft(event.target.value)}
                    hint="收起后重新展开仍保留已输入内容。"
                  />
                </Stack>
              </Disclosure>
              <Text variant="caption" tone="muted">
                Disclosure 基于原生 &lt;details&gt;，支持富摘要展示与受控展开；开启 lazyMount 时仅在首次展开后挂载子节点。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">Collapse 与 Disclosure 对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td>Collapse</td><td>多组同级区块折叠，支持 accordion 单组互斥</td></tr>
              <tr><td>Disclosure</td><td>单块次要详情或高级选项展开，支持富 summary 与 lazyMount</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">焦点与状态保持契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>能力</th><th>契约说明</th></tr>
            </thead>
            <tbody>
              <tr><td>手风琴焦点保护</td><td>动态切入 accordion 时优先保留当前持焦面板，防止用户正在编辑的内容突然收起</td></tr>
              <tr><td>关闭焦点回退</td><td>收起时若焦点在内容区，自动归还给触发标题按钮</td></tr>
              <tr><td>减少动态</td><td>遵循 prefers-reduced-motion 与 --rhine-duration-notice=0，即时切换高度</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
