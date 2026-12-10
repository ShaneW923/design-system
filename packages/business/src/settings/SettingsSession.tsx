import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type SetStateAction,
} from 'react';
// 只保留当前演示会话的已保存值；不写持久化存储，不接收密码或原始手机号。
const Session = createContext<Map<string, unknown> | undefined>(undefined);
export function SettingsSession({ children }: { children: ReactNode }) {
  const parent = useContext(Session),
    own = useRef(new Map<string, unknown>());
  return (
    <Session.Provider value={parent ?? own.current}>
      {children}
    </Session.Provider>
  );
}
export function useSettingsState<T>(key: string, initial: T | (() => T)) {
  const session = useContext(Session);
  const [value, setValue] = useState<T>(() =>
    session?.has(key)
      ? (session.get(key) as T)
      : typeof initial === 'function'
        ? (initial as () => T)()
        : initial,
  );
  const update = (next: SetStateAction<T>) =>
    setValue((current) => {
      const result =
        typeof next === 'function'
          ? (next as (current: T) => T)(current)
          : next;
      session?.set(key, result);
      return result;
    });
  return [value, update] as const;
}
