import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Button, Skeleton } from '@ds/react-arco';
import type { ISpec } from '@visactor/vchart';
import type { ChartTheme } from './theme';
const VChart = lazy(() =>
  import('@visactor/react-vchart').then((module) => ({
    default: module.VChart,
  })),
);
export function ChartRenderer({
  spec,
  theme,
  label,
  height = 240,
  className,
  style,
  onDatumClick,
}: {
  onDatumClick?: (datum: Record<string, unknown>) => void;
  spec: ISpec;
  theme?: ChartTheme;
  label: string;
  height?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const box = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const measure = () =>
      setWidth(Math.round(box.current?.getBoundingClientRect().width ?? 0));
    measure();
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  return (
    <figure
      ref={box}
      className={`ds-chart-canvas ${className ?? ''}`}
      style={{ height, ...style }}
      role="img"
      aria-label={label}
      data-chart-mode={theme?.mode}
      data-chart-background={theme?.background}
    >
      {error ? (
        <div role="alert">
          图表加载失败
          <Button
            onClick={() => {
              setError(false);
              setRetry((n) => n + 1);
            }}
          >
            重试
          </Button>
        </div>
      ) : !theme || !width ? (
        <Skeleton text={{ rows: 3 }} />
      ) : (
        <Suspense fallback={<Skeleton text={{ rows: 3 }} />}>
          <VChart
            key={`${theme.mode}-${retry}`}
            spec={{
              ...spec,
              autoFit: false,
              width,
              height,
              theme: theme.theme,
            }}
            options={{ autoFit: false }}
            onError={() => setError(true)}
            onClick={(event) => {
              if (event.datum && event.mark) onDatumClick?.(event.datum);
            }}
          />
        </Suspense>
      )}
    </figure>
  );
}
