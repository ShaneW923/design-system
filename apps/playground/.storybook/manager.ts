import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import { resolveSemantic } from '@ds/spec';

addons.setConfig({
  theme: create({
    base: 'light', brandTitle: '设计规范', brandUrl: './', brandTarget: '_self',
    appBg: resolveSemantic('background.primary', 'light'),
    barBg: resolveSemantic('background.primary', 'light'),
    colorSecondary: resolveSemantic('fill.primary', 'light'),
  }),
  layout: { showPanel: false },
  toolbar: {
    remount: { hidden: true },
    zoom: { hidden: true },
    fullscreen: { hidden: true },
    'open-in-editor': { hidden: true },
    addons: { hidden: true },
    'storybook/background': { hidden: true },
    'storybook/measure-addon/tool': { hidden: true },
    'storybook/outline': { hidden: true },
    'storybook/viewport/tool': { hidden: true },
  },
});
