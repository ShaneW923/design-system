import type { Preview } from '@storybook/react-vite';
import { ThemeProvider } from '@ds/react-arco';
import type { ThemeMode } from '@ds/spec';
import '../src/playground.css';
import { DocTrailContext } from '../src/components/DocPage';
import { MediaProvider, PersonAvatarProvider } from '@ds/business';
import { demoAvatar } from '../src/utils/demoAvatars';
import { demoImage } from '../src/utils/demoImages';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '亮色 / 暗色',
      toolbar: {
        title: '主题',
        icon: 'mirror',
        items: [
          { value: 'light', title: '亮色', icon: 'sun' },
          { value: 'dark', title: '暗色', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', shellThemePreference: 'light' },
  parameters: {
    layout: 'fullscreen',
    options: {
      storySort: { order: ['基础规范', ['颜色 Color', '字体 Typography', '间距 Spacing', '圆角 Radius', '阴影 Shadow'], '基础组件', ['通用', '布局', '数据展示', '数据输入', '反馈', '导航', '其他'], '业务组件', ['查询列表', '表单录入', '详情查看'], '套件', 'Internal'] },
    },
  },
  decorators: [
    (Story, context) => (
      <ThemeProvider mode={(context.globals.theme as ThemeMode) ?? 'light'}>
        <DocTrailContext.Provider value={context.title.split('/')}>
          <PersonAvatarProvider resolve={demoAvatar}>
            <MediaProvider resolve={demoImage}>
            <div className="pg-canvas">
              <Story />
            </div>
            </MediaProvider>
          </PersonAvatarProvider>
        </DocTrailContext.Provider>
      </ThemeProvider>
    ),
  ],
};

export default preview;
