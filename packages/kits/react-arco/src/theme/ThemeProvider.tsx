import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { ConfigProvider } from '@arco-design/web-react';
import zhCN from '@arco-design/web-react/es/locale/zh-CN';
import type { ThemeMode } from '@ds/spec';
import { paginationDefaultPageSize, paginationPageSizes } from '@ds/spec';
import { validateMessages } from './validate-messages';

/**
 * 组件默认值：按 DESIGN.md / behaviors.md 的交互规则统一设置，业务里不用每次写。
 *   - Form：提交校验失败时滚动到第一个错误字段；校验提示换成通顺的中文（validate-messages.ts）
 *   - Spin：延迟 300ms 再显示，接口很快返回时不闪（表格 loading 也用 Spin）
 *   - Pagination：统一小号 28，每页 10 / 20 / 50 / 100、默认 20（分页规格 v1；表格里的分页另见 components/Table.tsx）
 *   - Table：空单元格显示「-」（content.md「格式」）；默认无外框（表格规格 v1）
 */
const componentConfig = {
  Form: { scrollToFirstError: { block: 'center' as const }, validateMessages },
  Spin: { delay: 300 },
  Table: { placeholder: '-', border: false },
  Pagination: { size: 'small' as const, sizeOptions: [...paginationPageSizes], defaultPageSize: paginationDefaultPageSize },
};

const ThemeModeContext = createContext<ThemeMode>('light');

/** 当前是亮色还是暗色 */
export function useThemeMode(): ThemeMode {
  return useContext(ThemeModeContext);
}

export interface ThemeProviderProps {
  mode?: ThemeMode;
  children: ReactNode;
}

/**
 * 套件入口：挂上 spec 生成的主题变量，并切换 Arco 的亮/暗模式。
 * Arco 的暗色模式靠 body 上的 arco-theme="dark" 属性。
 */
export function ThemeProvider({ mode = 'light', children }: ThemeProviderProps) {
  useEffect(() => {
    if (mode === 'dark') document.body.setAttribute('arco-theme', 'dark');
    else document.body.removeAttribute('arco-theme');
  }, [mode]);

  return (
    <ThemeModeContext.Provider value={mode}>
      <ConfigProvider locale={zhCN} componentConfig={componentConfig}>{children}</ConfigProvider>
    </ThemeModeContext.Provider>
  );
}
