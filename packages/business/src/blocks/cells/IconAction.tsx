import type { ComponentProps } from 'react';
import { Button, Tooltip } from '@ds/react-arco';

export function IconAction({ label, ...props }: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip content={label}>
      <Button type="text" size="mini" {...props} aria-label={label} />
    </Tooltip>
  );
}
