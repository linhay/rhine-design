import { useState } from 'react';
import { Badge, Button, Checkbox, Inline, Result, SegmentedControl, Stack, Text } from '../components';

type ResultStatus = 'success' | 'info' | 'warning' | 'error';

const resultPresets: Record<ResultStatus, { title: string; description: string; primaryAction: string; secondaryAction: string }> = {
  success: {
    title: '发布校验已完成',
    description: '产物 CSS 与导出声明均已通过本地校验，未写入远端仓库。',
    primaryAction: '查看版本记录',
    secondaryAction: '返回总览',
  },
  info: {
    title: '已切换至只读快照',
    description: '当前视图展示的是 2026-11-29 的构建快照，所有编辑入口已锁定。',
    primaryAction: '切换到最新工作区',
    secondaryAction: '保留快照',
  },
  warning: {
    title: '存在 2 项未同步的本地草稿',
    description: '继续发布将忽略未保存的局部配置，建议先核对差异后再提交。',
    primaryAction: '检查差异',
    secondaryAction: '稍后处理',
  },
  error: {
    title: '远端校验连接失败',
    description: '未能读取目标索引，已有本地内容保持完整，可直接重试。',
    primaryAction: '重新校验',
    secondaryAction: '导出诊断日志',
  },
};

export function ResultGallery() {
  const [status, setStatus] = useState<ResultStatus>('success');
  const [showActions, setShowActions] = useState(true);
  const [feedback, setFeedback] = useState('尚未点击结果页动作');
  const preset = resultPresets[status];

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="结果状态切换"
          size="compact"
          items={[
            { value: 'success', label: 'success' },
            { value: 'info', label: 'info' },
            { value: 'warning', label: 'warning' },
            { value: 'error', label: 'error' },
          ]}
          value={status}
          onValueChange={value => setStatus(value as ResultStatus)}
        />
        <Checkbox
          label="显示后续动作按钮（action）"
          checked={showActions}
          onChange={event => setShowActions(event.target.checked)}
        />
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">RESULT · 终态结果反馈</span>
              <Badge tone={status === 'info' ? 'neutral' : status}>status="{status}"</Badge>
            </div>
            <Result
              status={status}
              title={preset.title}
              description={preset.description}
              action={showActions ? (
                <Inline gap={2}>
                  <Button onClick={() => setFeedback(`已触发主动作：${preset.primaryAction}`)}>
                    {preset.primaryAction}
                  </Button>
                  <Button variant="secondary" onClick={() => setFeedback(`已触发次动作：${preset.secondaryAction}`)}>
                    {preset.secondaryAction}
                  </Button>
                </Inline>
              ) : undefined}
            />
            <Text variant="caption" tone="muted">{feedback}</Text>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={2}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">FEEDBACK BOUNDARY · 结果页与其他反馈区分</span>
              </div>
              <Text variant="body">
                Result 用于流程结束或整块区域进入明确终态（提交成功、权限受阻、致命失败），提供清晰的下一步入口。
              </Text>
              <Text variant="caption" tone="muted">
                行内局部提示请使用 <a href="#alert">Alert / Notice</a>；无数据但并非出错时请使用 <a href="#empty">Empty 空状态</a>。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">status 语义对照</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>status</th><th>默认状态标签</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td>success</td><td>已完成</td><td>提交、发布或校验明确成功</td></tr>
              <tr><td>info</td><td>说明</td><td>只读状态、流程中转说明</td></tr>
              <tr><td>warning</td><td>需要处理</td><td>部分成功、存在需确认项</td></tr>
              <tr><td>error</td><td>失败</td><td>操作失败，需保留重试或恢复入口</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">文案与动作契约</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>规则</th><th>实现要求</th></tr>
            </thead>
            <tbody>
              <tr><td>文字常显</td><td>状态标签、标题与说明文字始终可见，不依赖纯色图标表达结果</td></tr>
              <tr><td>恢复入口</td><td>error / warning 场景通过 action 提供明确的重试或回退操作</td></tr>
              <tr><td>诚实边界</td><td>未写入远端数据时，文案不夸大为已持久化</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
