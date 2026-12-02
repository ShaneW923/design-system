// 先加载 Arco 默认样式，再用 spec 生成的变量覆盖
import '@arco-design/web-react/dist/css/arco.css';
import './theme/tokens.generated.css';

export { ThemeProvider, useThemeMode, type ThemeProviderProps } from './theme/ThemeProvider';

/**
 * 业务代码统一从套件导入控件：import { Button } from '@ds/react-arco'
 * 现在是原样转出 Arco；以后按控件规格做调整时，在这里替换成套件版本，调用方不用改。
 */
export * from '@arco-design/web-react';

// 套件版本（同名导出会覆盖上面的 Arco 原版）
export { Table, type TableProps } from './components/Table';
