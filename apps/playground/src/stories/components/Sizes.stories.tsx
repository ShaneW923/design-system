import type { Meta, StoryObj } from '@storybook/react-vite';
import { componentSpecs } from '@ds/spec';
import { ControlSizeOverview } from '../../components/ComponentSpec';

const meta: Meta = { title: 'Internal/控件尺寸', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

export const Overview: StoryObj = {
  name: '尺寸档位',
  render: () => (
    <>
      <h1 className="pg-h1">控件尺寸档位</h1>
      <p className="pg-lead">
        按钮、输入框、选择器、数字输入框、日期选择器、分页、标签页共用四档高度，每档差 4px，默认 32。
        同一行的控件用同一档；无特殊理由都用默认档。
      </p>
      <ControlSizeOverview />
      <h2 className="pg-h2">待你决定（汇总）</h2>
      {componentSpecs.flatMap((s) =>
        s.openQuestions.map((q) => (
          <div className="pg-question" key={q}>
            <b style={{ fontWeight: 600 }}>{s.title}</b>：{q}
          </div>
        )),
      )}
    </>
  ),
};

/** 分类页「通用 › 控件尺寸」里展示 */
export const SizesDoc = () => <>{Overview.render?.({} as never, {} as never)}</>;
