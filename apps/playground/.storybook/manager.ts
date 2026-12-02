import { addons } from 'storybook/manager-api';

// 规范类页面用不到底部 Controls 面板，默认收起（快捷键 A 可以再打开）
addons.setConfig({ showPanel: false });
