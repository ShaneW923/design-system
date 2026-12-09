import { forwardRef, type ComponentProps } from 'react';
/** Menu 的原生按钮外壳，避免默认 div 与表单内默认 submit。 */
export const MenuButton = forwardRef<
  HTMLButtonElement,
  ComponentProps<'button'>
>((props, ref) => <button {...props} ref={ref} type="button" />);
MenuButton.displayName = 'ShellMenuButton';
