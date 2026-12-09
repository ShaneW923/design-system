import { useEffect, useRef, useState } from 'react';
import { Modal } from '@ds/react-arco';
import { IconExclamationCircleFill } from '@ds/react-arco/icon';
const readHash = (fallback: string) => {
  if (typeof window === 'undefined' || !location.hash.startsWith('#/'))
    return fallback;
  try {
    return decodeURI(location.hash.slice(1));
  } catch {
    return location.hash.slice(1);
  }
};
export function useHashNavigation(initialKey: string, syncHash: boolean) {
  const [activeKey, setActiveKey] = useState(() =>
    syncHash ? readHash(initialKey) : initialKey,
  );
  const route = useRef(activeKey);
  const dirty = useRef(false);
  const index = useRef(0);
  const locked = useRef(false);
  const pending = useRef<{ key: string; delta: number }>();
  const allow = useRef<string>();
  const restoring = useRef(false);
  const confirm = () =>
    new Promise<boolean>((resolve) => {
      if (!dirty.current) return resolve(true);
      Modal.confirm({
        title: '放弃未保存的修改？',
        content: '离开后，已填写的内容不会保存。',
        okText: '放弃修改',
        cancelText: '继续编辑',
        autoFocus: false,
        className: 'ds-shell-confirm',
        style: { maxWidth: 'calc(100vw - 32px)' },
        icon: (
          <IconExclamationCircleFill
            style={{ color: 'var(--ds-color-text-warning)' }}
          />
        ),
        afterOpen: () =>
          document
            .querySelector<HTMLButtonElement>(
              '.ds-shell-confirm .arco-btn-secondary',
            )
            ?.focus(),
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
  const commit = (key: string) => {
    route.current = key;
    dirty.current = false;
    setActiveKey(key);
  };
  const navigate = async (key: string) => {
    if (key === route.current) return true;
    if (locked.current) return false;
    locked.current = true;
    const accepted = await confirm();
    locked.current = false;
    if (!accepted) return false;
    if (syncHash) {
      index.current += 1;
      history.pushState(
        { ...history.state, dsShellIndex: index.current },
        '',
        `#${key}`,
      );
    }
    commit(key);
    return true;
  };
  useEffect(() => {
    if (!syncHash) return;
    index.current = history.state?.dsShellIndex ?? 0;
    history.replaceState(
      { ...history.state, dsShellIndex: index.current },
      '',
      `#${route.current}`,
    );
    const changed = () => {
      const key = readHash(initialKey);
      if (restoring.current) {
        if (key !== route.current) return;
        restoring.current = false;
        const request = pending.current;
        if (!request) return;
        confirm().then((accepted) => {
          pending.current = undefined;
          locked.current = false;
          if (accepted) {
            allow.current = request.key;
            history.go(request.delta);
          }
        });
        return;
      }
      if (key === route.current || locked.current) return;
      const nextIndex = history.state?.dsShellIndex ?? index.current + 1;
      history.replaceState(
        { ...history.state, dsShellIndex: nextIndex },
        '',
        location.href,
      );
      if (
        dirty.current &&
        allow.current !== key &&
        nextIndex !== index.current
      ) {
        locked.current = true;
        pending.current = { key, delta: nextIndex - index.current };
        restoring.current = true;
        history.go(index.current - nextIndex);
        return;
      }
      allow.current = undefined;
      index.current = nextIndex;
      commit(key);
    };
    window.addEventListener('hashchange', changed);
    window.addEventListener('popstate', changed);
    return () => {
      window.removeEventListener('hashchange', changed);
      window.removeEventListener('popstate', changed);
    };
  }, [syncHash]);
  return {
    activeKey,
    navigate,
    onDirtyChange: (value: boolean) => {
      dirty.current = value;
    },
  };
}
