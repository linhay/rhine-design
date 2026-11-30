import { useState } from 'react';
import { Badge, Button, Checkbox, Inline, Stack, Text, TextField, Util } from '../components';

export function UtilGallery() {
  const [rawValue, setRawValue] = useState('120');
  const [rawMin, setRawMin] = useState('0');
  const [rawMax, setRawMax] = useState('100');
  const [isActive, setIsActive] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const parsedValue = rawValue.trim() === '' ? Number.NaN : Number(rawValue);
  const parsedMin = Number(rawMin);
  const parsedMax = Number(rawMax);

  let clampResult: { ok: true; value: number } | { ok: false; error: string };
  try {
    clampResult = { ok: true, value: Util.clamp(parsedValue, parsedMin, parsedMax) };
  } catch (error) {
    clampResult = { ok: false, error: error instanceof Error ? error.message : '边界无效' };
  }

  const joinedClasses = Util.classNames(
    'rhine-demo',
    isActive && 'is-active',
    isCompact && 'is-compact',
    isMuted && 'is-muted',
    undefined,
    null,
    false,
  );

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <Inline gap={2}>
          {['-20', '42', '120', 'NaN'].map(preset => (
            <Button
              key={preset}
              variant={rawValue === preset ? 'primary' : 'quiet'}
              onClick={() => setRawValue(preset)}
            >
              value = {preset}
            </Button>
          ))}
        </Inline>
        <Badge tone={clampResult.ok ? 'success' : 'error'}>
          {clampResult.ok ? `clamp → ${clampResult.value}` : 'RangeError'}
        </Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">UTIL.CLAMP · 数值边界钳制</span>
            </div>
            <TextField
              label="待钳制数值"
              value={rawValue}
              onChange={event => setRawValue(event.target.value)}
              hint="输入任意数字或 NaN；NaN 会安全回退到 min。"
            />
            <Inline gap={3}>
              <TextField label="下限 min" value={rawMin} onChange={event => setRawMin(event.target.value)} />
              <TextField label="上限 max" value={rawMax} onChange={event => setRawMax(event.target.value)} />
            </Inline>
            {clampResult.ok ? (
              <Text variant="code">
                Util.clamp({Number.isNaN(parsedValue) ? 'NaN' : parsedValue}, {parsedMin}, {parsedMax}) === {clampResult.value}
              </Text>
            ) : (
              <Text tone="error" variant="caption">
                抛出 RangeError：{clampResult.error}
              </Text>
            )}
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">UTIL.CLASSNAMES · 条件类名拼接</span>
              </div>
              <Inline gap={4}>
                <Checkbox label="is-active" checked={isActive} onChange={event => setIsActive(event.target.checked)} />
                <Checkbox label="is-compact" checked={isCompact} onChange={event => setIsCompact(event.target.checked)} />
                <Checkbox label="is-muted" checked={isMuted} onChange={event => setIsMuted(event.target.checked)} />
              </Inline>
              <Text variant="code">{joinedClasses}</Text>
              <Text variant="caption" tone="muted">
                自动过滤 false、null、undefined 与空字符串，返回单空格分隔的类名字符串。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">API 签名</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>方法</th><th>参数与返回</th></tr>
            </thead>
            <tbody>
              <tr><td>Util.classNames(...parts)</td><td>接收 string | false | null | undefined，返回拼接后的 string</td></tr>
              <tr><td>Util.clamp(value, min, max)</td><td>将 value 钳制到 [min, max]，NaN 回退至 min</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">纯函数与冻结契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>约束</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>确定性纯函数</td><td>不访问 DOM、不读写本地存储、不修改全局主题或状态</td></tr>
              <tr><td>Object.freeze</td><td>导出对象已冻结，禁止运行时动态挂载或覆写方法</td></tr>
              <tr><td>非法边界保护</td><td>当 min / max 非有限数或 min &gt; max 时显式抛出 RangeError</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
