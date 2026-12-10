import type { CSSProperties } from 'react';
import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { useChartTheme } from './theme';
export interface GaugeChartProps
  extends Omit<ChartCardProps, 'data' | 'summary'> {
  value: number;
  target: number;
  className?: string;
  style?: CSSProperties;
}
export function GaugeChart({ value, target, ...props }: GaugeChartProps) {
  const theme = useChartTheme();
  const percent = target > 0 ? (value / target) * 100 : 0;
  const summary = `${props.title}，完成 ${value}，目标 ${target}，完成率 ${percent.toFixed(1)}%`;
  // 用两个扇区构成半圆进度；角度直接按比例分配，不引入指针或状态分段。
  const clamped = Math.max(0, Math.min(100, percent));
  const spec = {
    type: 'pie',
    data: {
      id: 'data',
      values: [
        { category: '已完成', value: clamped },
        { category: '剩余', value: 100 - clamped },
      ],
    },
    categoryField: 'category',
    valueField: 'value',
    startAngle: -180,
    endAngle: 0,
    innerRadius: 0.76,
    outerRadius: 0.96,
    centerY: '80%',
    animation: false,
    color: {
      type: 'ordinal',
      domain: ['已完成', '剩余'],
      range: [theme?.palette[0], theme?.track],
    },
    legends: { visible: false },
    label: { visible: false },
    padding: 16,
  } as ISpec;
  return (
    <ChartCard
      {...props}
      data={target > 0 ? [{ category: '目标完成', series: '本期', value }] : []}
      summary={summary}
    >
      <div className="ds-dashboard-gauge">
        <ChartRenderer spec={spec} theme={theme} label={summary} height={240} />
        <div className="ds-dashboard-gauge-value">
          <strong>{percent.toFixed(1)}%</strong>
          <span>目标 {target.toLocaleString('zh-CN')}</span>
        </div>
      </div>
    </ChartCard>
  );
}
