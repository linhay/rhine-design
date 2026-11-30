import { useState } from 'react';
import { Badge, Button, Checkbox, ConfigProvider, Inline, Menu, SegmentedControl, Stack, Text, TextField, useConfig, type Density } from '../components';

function ScopeReadout({ prefix }: { prefix: string }) {
  const { density } = useConfig();
  return (
    <div className="ds-config-scope__head">
      <span className="ds-config-scope__tag">{prefix}</span>
      <Badge tone={density === 'compact' ? 'warning' : 'neutral'}>
        density = {density}
      </Badge>
    </div>
  );
}

export function ConfigProviderGallery() {
  const [density, setDensity] = useState<Density>('compact');
  const [lockInnerRegular, setLockInnerRegular] = useState(true);
  const [outerDraft, setOuterDraft] = useState('草稿不随密度切换丢失');
  const [innerDraft, setInnerDraft] = useState('内层可独立复位为常规');
  const [menuResult, setMenuResult] = useState('未选择');

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="外层密度"
          items={[
            { value: 'regular', label: '常规 regular' },
            { value: 'compact', label: '紧凑 compact' },
          ]}
          value={density}
          onValueChange={value => setDensity(value as Density)}
        />
        <Checkbox
          label="内层嵌套强制复位为 regular"
          checked={lockInnerRegular}
          onChange={event => setLockInnerRegular(event.target.checked)}
        />
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <ConfigProvider density={density}>
            <div className="ds-config-pane">
              <Stack gap={4}>
                <ScopeReadout prefix="OUTER SCOPE · 实时作用域" />
                <TextField
                  label="区域名称"
                  value={outerDraft}
                  onChange={event => setOuterDraft(event.target.value)}
                  hint="切换上方密度仅调整内距与字段间距，不重置输入草稿。"
                />
                <Inline gap={2}>
                  <Button>保存配置</Button>
                  <Button variant="secondary" onClick={() => setOuterDraft('草稿不随密度切换丢失')}>恢复示例</Button>
                  <Menu
                    label="作用域浮层菜单"
                    trigger={<Button variant="quiet">浮层继承：{menuResult}</Button>}
                    items={[
                      { id: 'inherit', label: 'Portal 自动继承密度', onSelect: () => setMenuResult('已验证继承') },
                      { id: 'keep', label: '保持 44px 命中高度', onSelect: () => setMenuResult('44px 达标') },
                    ]}
                  />
                </Inline>

                <div className="ds-config-nested">
                  <ConfigProvider density={lockInnerRegular ? 'regular' : density}>
                    <Stack gap={3}>
                      <ScopeReadout prefix={lockInnerRegular ? 'NESTED · 独立复位' : 'NESTED · 继承外层'} />
                      <TextField
                        label="内层独立字段"
                        value={innerDraft}
                        onChange={event => setInnerDraft(event.target.value)}
                      />
                      <Inline gap={2}>
                        <Button variant="secondary">内层动作</Button>
                      </Inline>
                    </Stack>
                  </ConfigProvider>
                </div>
              </Stack>
            </div>
          </ConfigProvider>
        </div>

        <div className="ds-config-compare">
          {(['regular', 'compact'] as const).map(mode => (
            <ConfigProvider key={mode} density={mode}>
              <div className="ds-config-compare__item">
                <Stack gap={3}>
                  <ScopeReadout prefix={mode === 'regular' ? '对照 A · 常规 regular' : '对照 B · 紧凑 compact'} />
                  <TextField label="对比字段" defaultValue={mode === 'regular' ? '内距 12px · 间距 8px' : '内距 8px · 间距 4px'} readOnly />
                  <Inline gap={2}>
                    <Button variant="secondary">{mode === 'regular' ? '按钮内距 16px' : '按钮内距 10px'}</Button>
                    <Text variant="caption" tone="muted">命中高度 ≥ 44px</Text>
                  </Inline>
                </Stack>
              </div>
            </ConfigProvider>
          ))}
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">密度变量对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>Token</th><th>regular</th><th>compact</th></tr>
            </thead>
            <tbody>
              <tr><td>--rhine-surface-padding</td><td>24px</td><td>16px</td></tr>
              <tr><td>--rhine-button-padding-inline</td><td>16px</td><td>10px</td></tr>
              <tr><td>--rhine-input-padding-inline</td><td>12px</td><td>8px</td></tr>
              <tr><td>--rhine-field-gap</td><td>8px</td><td>4px</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">职责与边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>能力</th><th>契约说明</th></tr>
            </thead>
            <tbody>
              <tr><td>局部密度</td><td>仅作用于子树间距与内边距，不缩减 44px 交互目标</td></tr>
              <tr><td>主题边界</td><td>不切换配色主题，主题仍由 ThemeProvider 拥有</td></tr>
              <tr><td>浮层继承</td><td>Dialog / Popover / Menu / Tooltip 自动继承作用域密度</td></tr>
              <tr><td>嵌套复位</td><td>内层包裹 density="regular" 可独立恢复常规间距</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
