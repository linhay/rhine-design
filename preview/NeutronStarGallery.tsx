import { useState } from 'react';
import { Button, Disclosure, Inline, NeutronStarBackdrop, Select, Stack, Switch, Text, TextField } from '../components';

export function NeutronStarGallery() {
  const [replay, setReplay] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [appearance, setAppearance] = useState<'theme' | 'original'>('theme');

  return (
    <section id="neutron-star" className="ds-neutron-page">
      <div className="ds-hero">
        <div>
          <p className="ds-kicker">01 / NEUTRON STAR</p>
          <h1>中子星 · 磁场与星尘</h1>
          <p>偶极磁场线、流动粒子与极向喷流围绕星核低频公转；先完整观赏画面，再按需展开控制与前景组合。</p>
        </div>
      </div>

      <div className="ds-neutron-frame">
        <NeutronStarBackdrop
          key={replay}
          data-neutron-example="artwork"
          aria-label="中子星艺术"
          role="group"
          appearance={appearance}
          reducedMotion={reduced}
          style={{ minHeight: 520 }}
        />
      </div>

      <div className="ds-neutron-panels">
        <Disclosure title="演示控制">
          <div className="ds-neutron-controls">
            <Select label="艺术配色" value={appearance} onChange={event => setAppearance(event.target.value as 'theme' | 'original')}>
              <option value="theme">跟随界面主题</option>
              <option value="original">原始深空</option>
            </Select>
            <Switch label="减少中子星动态" checked={reduced} onCheckedChange={setReduced} />
            <Button variant="secondary" onClick={() => setReplay(value => value + 1)}>重播中子星</Button>
          </div>
          <p className="ds-caption ds-gap-top">艺术配色切换时保持当前公转相位；重播仅重建上方画布，不影响下方输入草稿。</p>
        </Disclosure>

        <Disclosure title="查看内容组合">
          <NeutronContentExample appearance={appearance} reducedMotion={reduced} />
        </Disclosure>
      </div>

      <div className="ds-spec-grid">
        <div>
          <h3 className="ds-spec-title">天文几何与粒子规模</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>层级</th><th>参数</th><th>视觉职责</th></tr>
            </thead>
            <tbody>
              <tr><td>偶极磁场</td><td>28 条曲线</td><td>内外双层细线勾勒磁力壳</td></tr>
              <tr><td>流动粒子</td><td>560 颗</td><td>沿磁力线循环漂移</td></tr>
              <tr><td>星尘背景</td><td>700 颗</td><td>低对比慢速公转衬托景深</td></tr>
              <tr><td>公转周期</td><td>28s / 圈</td><td>克制低频，不干扰前景阅读</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="ds-spec-title">性能与无障碍边界</h3>
          <table className="ds-spec-table">
            <thead>
              <tr><th>条件</th><th>运行行为</th></tr>
            </thead>
            <tbody>
              <tr><td>减少动态</td><td>系统、顶栏或局部开启均定格静态画面</td></tr>
              <tr><td>离屏 / 隐藏</td><td>IntersectionObserver 与 visibilitychange 自动停绘</td></tr>
              <tr><td>WebGL 不可用</td><td>平滑回退至纯 CSS 静态轨道图形</td></tr>
              <tr><td>语义边界</td><td>纯装饰背景，不表达加载或业务进度</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function NeutronContentExample({ appearance, reducedMotion }: { appearance: 'theme' | 'original'; reducedMotion: boolean }) {
  const [name, setName] = useState('Rhine Observatory');
  return (
    <div className="ds-neutron-frame">
      <NeutronStarBackdrop
        data-neutron-example="content"
        aria-label="中子星内容组合"
        role="group"
        appearance={appearance}
        reducedMotion={reducedMotion}
        style={{ minHeight: 420 }}
      >
        <div className="ds-neutron-overlay">
          <Stack gap={4}>
            <Stack gap={1}>
              <Text as="h3" variant="heading">前景内容保持清晰</Text>
              <Text tone="muted">无冗余嵌套卡片，文字与控件在渐变遮罩上保持稳定对比度。</Text>
            </Stack>
            <TextField
              label="观测名称"
              value={name}
              onChange={event => setName(event.target.value)}
              hint="本地演示草稿；切换配色或重播不会清空。"
            />
            <Inline gap={2}>
              <Button>开始观测</Button>
              <Button variant="secondary">查看介绍</Button>
              <Button disabled>暂不可用</Button>
            </Inline>
          </Stack>
        </div>
      </NeutronStarBackdrop>
    </div>
  );
}
