import { useRef, useState, type ReactElement } from 'react';
import { Tooltip } from '@ds/react-arco';

/** 只在文字被截断（显示省略号）时才在悬停时显示完整内容。 */
export function OverflowTip({ content, children }: { content: string; children: ReactElement }) {
  const box = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  function change(visible: boolean) {
    // 子元素里标了 data-overflow 的才是真正截断的那一层（如标题外包 h3、里面是按钮）。
    const child = box.current?.firstElementChild as HTMLElement | null;
    const element = child?.querySelector<HTMLElement>('[data-overflow]') ?? child;
    setOpen(visible && Boolean(element && element.scrollWidth > element.clientWidth));
  }
  return (
    <span ref={box} className="ds-overflow-tip">
      <Tooltip content={content} popupVisible={open} onVisibleChange={change}>
        {children}
      </Tooltip>
    </span>
  );
}
