import { useEffect, useState } from 'react';
import { useThemeMode } from '@ds/react-arco';
import type { ITheme } from '@visactor/vchart';
export function readChartTheme(mode: 'light' | 'dark') {
  // 规范变量定义在 html body，暗色覆盖在 body[arco-theme]；根节点只提供字体等静态变量。
  const body = getComputedStyle(document.body);
  const root = getComputedStyle(document.documentElement);
  const variable = (name: string) =>
    body.getPropertyValue(name).trim() || root.getPropertyValue(name).trim();
  const color = (name: string) => variable(`--ds-color-${name}`);
  const palette = Array.from({ length: 8 }, (_, index) =>
    color(`chart-categorical-${index + 1}`),
  );
  const font = variable('--ds-font-family-sans');
  const numeric = variable('--ds-font-family-numeric');
  const axis = {
    label: {
      style: { fill: color('text-medium'), fontSize: 12, fontFamily: numeric },
    },
    domainLine: { style: { stroke: color('border-weak') } },
    tick: { visible: false },
    grid: { style: { stroke: color('border-weak'), lineDash: [3, 3] } },
    title: { visible: false },
  };
  const shadow = variable('--ds-shadow-2');
  const shadowNumbers =
    shadow.match(/-?\d+(?:\.\d+)?px/g)?.map(parseFloat) ?? [];
  const shadowColor =
    shadow.match(/(?:rgba?|hsla?)\([^)]*\)/)?.[0] ?? color('border-weak');
  const tooltipText = {
    fill: color('text-strong'),
    fontColor: color('text-strong'),
    fontSize: 12,
    fontFamily: font,
  };
  const theme: ITheme = {
    type: mode,
    background: color('background-primary'),
    fontFamily: font,
    colorScheme: { default: palette },
    mark: {
      text: {
        style: {
          fill: color('text-strong'),
          fontSize: 12,
          fontFamily: numeric,
        },
      },
    },
    component: {
      axis,
      axisBand: axis,
      axisLinear: axis,
      discreteLegend: {
        item: {
          label: {
            style: {
              fill: color('text-medium'),
              fontSize: 12,
              fontFamily: font,
            },
          },
        },
      },
      tooltip: {
        panel: {
          backgroundColor: color('background-elevated'),
          border: { color: color('border-weak'), width: 1, radius: 8 },
          shadow: {
            x: shadowNumbers[0] ?? 0,
            y: shadowNumbers[1] ?? 4,
            blur: shadowNumbers[2] ?? 16,
            spread: shadowNumbers[3] ?? 0,
            color: shadowColor,
          },
        },
        titleLabel: tooltipText,
        keyLabel: tooltipText,
        valueLabel: { ...tooltipText, fontFamily: numeric },
      },
    },
  };
  return {
    theme,
    palette,
    sequential: Array.from({ length: 6 }, (_, i) =>
      color(`chart-sequential-${i + 1}`),
    ),
    track: color('fill-secondary'),
    muted: color('text-medium'),
    text: color('text-strong'),
    numeric,
    mode,
    background: color('background-primary'),
  };
}
export type ChartTheme = ReturnType<typeof readChartTheme>;
export function useChartTheme() {
  const mode = useThemeMode();
  const [theme, setTheme] = useState<ChartTheme>();
  useEffect(() => {
    // ThemeProvider 的 body 属性在 effect 更新；下一帧再读取，且监听原生属性变化。
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setTheme(readChartTheme(mode)));
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['arco-theme'],
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [mode]);
  return theme;
}
