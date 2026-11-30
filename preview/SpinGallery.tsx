import { useState } from 'react';
import { Badge, Checkbox, Progress, SegmentedControl, Skeleton, Spin, Stack, Text } from '../components';

const labelPresets = [
  { value: 'config', label: '读取配置', text: '正在读取工作区配置…' },
  { value: 'build', label: '校验产物', text: '正在校验构建产物…' },
  { value: 'sync', label: '同步状态', text: '正在同步远端状态…' },
] as const;

export function SpinGallery() {
  const [spinning, setSpinning] = useState(true);
  const [presetKey, setPresetKey] = useState<(typeof labelPresets)[number]['value']>('config');
  const activePreset = labelPresets.find(item => item.value === presetKey) ?? labelPresets[0];

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="加载提示文案"
          size="compact"
          items={labelPresets.map(item => ({ value: item.value, label: item.label }))}
          value={presetKey}
          onValueChange={value => setPresetKey(value as (typeof labelPresets)[number]['value'])}
        />
        <Checkbox
          label="处于加载态（spinning）"
          checked={spinning}
          onChange={event => setSpinning(event.target.checked)}
        />
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={4}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">SPIN · 轻量内联加载指示</span>
              <Badge tone={spinning ? 'warning' : 'neutral'}>
                {spinning ? 'spinning = true' : 'spinning = false'}
              </Badge>
            </div>
            <Spin label={activePreset.text} spinning={spinning} />
            <Text variant="caption" tone="muted">
              Spin 始终伴随可读状态文案（role="status"）；停止时明确切换为「已停止」，不会残留空转图标。
            </Text>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={3}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">COMPANIONS · 与骨架屏、进度条对照</span>
              </div>
              <Skeleton label="内容骨架占位示例" lines={2} />
              <Progress label="未知总量的进度示例" value={null} />
              <Text variant="caption" tone="muted">
                整块内容首屏加载优先用 Skeleton；有明确进度阶段时用 Progress；仅在局部轻量异步等待时使用 Spin。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">加载态组件选型</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>组件</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td>Spin</td><td>局部操作、面板局部刷新或轻量异步等待</td></tr>
              <tr><td>Skeleton</td><td>首次进入页面时的文本/列表结构占位，避免布局抖动</td></tr>
              <tr><td>Progress</td><td>可量化百分比任务，或需要显式进度条轨道的长耗时任务</td></tr>
              <tr><td>Button busy</td><td>按钮点击提交态，原地保持按钮尺寸和键盘焦点</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">无障碍与动效契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>规则</th><th>实现要求</th></tr>
            </thead>
            <tbody>
              <tr><td>role="status"</td><td>状态文字实时向屏幕阅读器播报，不依赖纯动画图形</td></tr>
              <tr><td>不覆盖旧数据</td><td>刷新失败或二次加载时尽量保留已有内容，不整页白屏遮挡</td></tr>
              <tr><td>减少动态</td><td>遵循系统 prefers-reduced-motion，减弱或停用旋转动效</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
