import { useState } from 'react';
import { Badge, Button, Inline, Stack, Text, TextField, Watermark } from '../components';

const textPresets = ['内部评审 · 只读', '演示环境', '草稿勿外传'] as const;

export function WatermarkGallery() {
  const [text, setText] = useState('内部评审 · 只读');
  const [clicks, setClicks] = useState(0);
  const [note, setNote] = useState('水印下方文字与输入框均可正常选中与编辑');

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <Inline gap={2}>
          {textPresets.map(preset => (
            <Button
              key={preset}
              variant={text === preset ? 'primary' : 'quiet'}
              onClick={() => setText(preset)}
            >
              {preset}
            </Button>
          ))}
        </Inline>
        <Badge tone="neutral">pointer-events: none</Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">WATERMARK · 非阻断平铺水印</span>
              <Badge tone="success">交互点击：{clicks} 次</Badge>
            </div>
            <div style={{ border: '1px solid var(--ds-line, var(--rhine-line))', borderRadius: 'var(--rhine-radius-control)', padding: 18 }}>
              <Watermark text={text || '演示'}>
                <Stack gap={3}>
                  <Text variant="heading">季度架构评审纪要（演示）</Text>
                  <Text>
                    水印层仅用于归属与环境提示，采用低对比度斜向平铺，不遮挡正文阅读，也不拦截下方控件的点击与文本选择。
                  </Text>
                  <TextField
                    label="验证下方可输入"
                    value={note}
                    onChange={event => setNote(event.target.value)}
                  />
                  <Inline gap={2}>
                    <Button variant="secondary" onClick={() => setClicks(value => value + 1)}>
                      测试点击穿透（{clicks}）
                    </Button>
                  </Inline>
                </Stack>
              </Watermark>
            </div>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">CUSTOM TEXT · 自定义水印文案</span>
              </div>
              <TextField
                label="水印文本（text）"
                value={text}
                onChange={event => setText(event.target.value)}
                hint="建议控制在 12 字以内，避免平铺重叠。"
              />
              <Text variant="caption" tone="muted">
                水印节点标记了 aria-hidden="true"，屏幕阅读器不会重复朗读平铺文案，避免干扰页面正文。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">属性说明</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>属性</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>text</td><td>平铺显示的水印文案（如环境名、评审人或保密级别）</td></tr>
              <tr><td>children</td><td>被水印覆盖的业务内容区域，保持原有点击与选字能力</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">可访问性与安全边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>约束</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>aria-hidden</td><td>平铺层对辅助技术隐藏，不制造冗余朗读噪音</td></tr>
              <tr><td>点击穿透</td><td>水印层不接收指针事件，确保下方表单与按钮完全可用</td></tr>
              <tr><td>非防篡改机制</td><td>前端视觉水印仅用于提示与归属标识，不替代服务端权限控制</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
