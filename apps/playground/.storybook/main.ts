import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  framework: { name: '@storybook/react-vite', options: {} },
  // 关闭匿名统计与崩溃上报（也避免启动时等待网络）
  core: { disableTelemetry: true, enableCrashReports: false },
  features: { sidebarOnboardingChecklist: false },
};

export default config;
