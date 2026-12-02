import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorSystemCards, ColorSystemRamps } from '../../components/ColorSystemCompare';
import { TagColorCompare } from '../../components/TagColorCompare';
import { HueCoverage } from '../../components/HueCoverage';

const meta: Meta = {
  title: 'Research/Color Systems',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Compare: StoryObj = {
  name: '配色方案对比',
  globals: { theme: 'light' },
  render: () => (
    <>
      <h1 className="pg-h1">配色方案对比</h1>
      <p className="pg-lead">
        9 套方案的状态色，色值全部取自各方案在 npm 上发布的官方包。每张卡片上排是状态实底（按钮），
        下排是提示条（浅底 + 状态图标）。L 是 OKLCH 明度，数值越大越亮；徽标是文字在实底上的对比度。
      </p>
      <ColorSystemCards />
      <h2 className="pg-h2">成功色阶 · 明度对比</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>描边的格子是该方案实际用作实底或图标的档位。</p>
      <ColorSystemRamps kind="success" />
      <h2 className="pg-h2">警告色阶 · 明度对比</h2>
      <ColorSystemRamps kind="warning" />
    </>
  ),
};

export const TagYellowOrange: StoryObj = {
  name: '黄 / 橙标签对照',
  globals: { theme: 'light' },
  render: () => (
    <>
      <h1 className="pg-h1">黄色与橙色标签怎么区分</h1>
      <p className="pg-lead">
        各方案的浅色标签。ΔE 是 OKLab 色差（×100），越大越容易区分；一般 ≥ 7 才能一眼看出不同。
        规律：各家的黄、橙标签底色都几乎一样（ΔE 1～6），区分主要靠文字色相——橙标签文字偏红棕（色相 43°～53°），
        黄标签文字偏金棕 / 橄榄棕（色相 75°～97°）。
      </p>
      <TagColorCompare />
    </>
  ),
};

export const HueCoverageStory: StoryObj = {
  name: '色相覆盖',
  globals: { theme: 'light' },
  render: () => (
    <>
      <h1 className="pg-h1">国内主流色板的色相覆盖</h1>
      <p className="pg-lead">
        每个色块按 OKLCH 色相角落在 0°–360° 的轴上。当前色板一行里的浅橙底色标出超过 90° 的空缺。
        Arco、Ant Design、Semi 都覆盖了青色（约 195°）、青柠（约 127°）、品红 / 粉（约 330°–10°）；当前色板已在 v6 补齐这三处。
      </p>
      <HueCoverage />
    </>
  ),
};
