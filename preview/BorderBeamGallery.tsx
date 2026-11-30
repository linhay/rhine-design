import { useState } from 'react';
import { Badge, BorderBeam, Button, Inline, SegmentedControl, Stack, Text } from '../components';

type BeamVariant = 'callout' | 'release';

export function BorderBeamGallery() {
  const [variant, setVariant] = useState<BeamVariant>('callout');
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <div className="ds-config-demo">
      <div className="ds-config-bar">
        <SegmentedControl
          label="装饰承载场景"
          size="compact"
          items={[
            { value: 'callout', label: '重点推荐区块' },
            { value: 'release', label: '版本亮点卡片' },
          ]}
          value={variant}
          onValueChange={value => setVariant(value as BeamVariant)}
        />
        <Badge tone="neutral">纯视觉装饰 · 非加载进度</Badge>
      </div>

      <div className="ds-config-columns">
        <div className="ds-config-scope">
          <Stack gap={3}>
            <div className="ds-config-scope__head">
              <span className="ds-config-scope__tag">BORDER BEAM · 克制边框流光</span>
            </div>
            <BorderBeam label="边框装饰">
              <div style={{ padding: 20, background: 'var(--rhine-surface)' }}>
                <Stack gap={3}>
                  <Inline gap={2}>
                    <Text variant="heading">
                      {variant === 'callout' ? 'Rhine Design · 暖纸编辑风壳层' : 'Web v0.18.1 · Trusted OIDC 发布'}
                    </Text>
                    <Badge tone="success">{variant === 'callout' ? '预览中' : '已验证'}</Badge>
                  </Inline>
                  <Text>
                    {variant === 'callout'
                      ? '单页面最多用于一处重点焦点区域，低频流光只作视觉引导，不抢占正文阅读注意力。'
                      : '流光动效在系统开启「减少动态」时自动静止，不影响内部按钮与键盘焦点环。'}
                  </Text>
                  <Inline gap={2}>
                    <Button variant="secondary" onClick={() => setAcknowledged(value => !value)}>
                      {acknowledged ? '已标记已读' : '测试内部交互'}
                    </Button>
                  </Inline>
                </Stack>
              </div>
            </BorderBeam>
          </Stack>
        </div>

        <div className="ds-config-compare">
          <div className="ds-config-compare__item">
            <Stack gap={2}>
              <div className="ds-config-scope__head">
                <span className="ds-config-scope__tag">ANTI-PATTERNS · 禁止滥用边界</span>
              </div>
              <Text variant="body">
                BorderBeam 仅用于静态重点区块的轻度视觉高亮，内部已附带屏幕阅读器声明「只是装饰，不表示进度」。
              </Text>
              <Text variant="caption" tone="muted">
                请勿将其用于替代 <a href="#progress">Progress 进度条</a>、<a href="#spin">Spin 加载中</a> 或表单校验错误框；同一屏内不建议同时出现多个流光边框。
              </Text>
            </Stack>
          </div>
        </div>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">属性与语义声明</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>属性</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>label</td><td>供屏幕阅读器声明该流光仅为装饰，不代表同步或加载状态</td></tr>
              <tr><td>children</td><td>承载的重点内容区块，保持原有圆角与内部可访问性</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">使用与动效约束</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>规则</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr><td>单屏克制</td><td>每屏最多出现 1 处，避免数据工作台产生视觉噪音</td></tr>
              <tr><td>禁止表义</td><td>不表示加载中、选中态或错误态，状态必须由文字与 Badge 表达</td></tr>
              <tr><td>减少动态</td><td>在 reduced-motion 环境下退化为静态细边框</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
