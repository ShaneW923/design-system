import { useState } from 'react';
import { Button, Message, Space } from '@ds/react-arco';
import { IconFolder } from '@ds/react-arco/icon';
import {
  AppShell,
  TopBar,
  SideNav,
  UserMenu,
  NotificationPopover,
  ResultPage,
  AppBreadcrumb,
  WorkbenchCard,
  type ShellThemePreference,
  type SideNavVariant,
} from '@ds/business';
import {
  appNavigation,
  makeNotifications,
} from '../../../../../packages/business/src/shell/data';
export function MenuExamples() {
  const [active, setActive] = useState('/projects/list');
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(224px,1fr))',
        gap: 16,
      }}
    >
      {(['accordion', 'grouped', 'dual', 'collapsed'] as SideNavVariant[]).map(
        (variant) => (
          <WorkbenchCard
            key={variant}
            title={
              {
                accordion: '手风琴导航',
                grouped: '分类导航',
                dual: '双列导航',
                collapsed: '收起导航',
              }[variant]
            }
          >
            <div
              style={{
                width: variant === 'collapsed' ? 48 : 224,
                height: 440,
                overflow: 'auto',
              }}
            >
              <SideNav
                items={appNavigation}
                activeKey={active}
                onNavigate={setActive}
                variant={variant}
              />
            </div>
          </WorkbenchCard>
        ),
      )}
    </div>
  );
}
export function UserExample({
  theme,
  onThemeChange,
}: {
  theme: ShellThemePreference;
  onThemeChange: (mode: ShellThemePreference) => void;
}) {
  return (
    <UserMenu
      name="林一"
      account="lin.yi"
      department="协作团队"
      role="项目负责人"
      theme={theme}
      onThemeChange={onThemeChange}
      onProfile={() => Message.info('演示：个人中心')}
      onSettings={() => Message.info('演示：账号设置')}
      helpHref="https://shanew923.github.io/design-system/"
    />
  );
}
export function NotificationExample({ empty = false }: { empty?: boolean }) {
  const [items, setItems] = useState(() => (empty ? [] : makeNotifications()));
  return (
    <NotificationPopover
      items={items}
      onRead={(id) =>
        setItems((all) =>
          all.map((item) => (item.id === id ? { ...item, read: true } : item)),
        )
      }
      onReadAll={() =>
        setItems((all) => all.map((item) => ({ ...item, read: true })))
      }
      onViewAll={() => Message.info('演示：查看全部消息')}
    />
  );
}
export function HeaderExamples({
  theme,
  onThemeChange,
}: {
  theme: ShellThemePreference;
  onThemeChange: (mode: ShellThemePreference) => void;
}) {
  const [active, setActive] = useState('/projects/list');
  const user = <UserExample theme={theme} onThemeChange={onThemeChange} />;
  const helpers = {
    onHelp: () => Message.info('演示：帮助'),
    onSettings: () => Message.info('演示：设置'),
  };
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <TopBar
        searchItems={appNavigation}
        activeKey={active}
        onNavigate={setActive}
        onHome={() => setActive('/workbench/personal')}
        notifications={<NotificationExample />}
        user={user}
        {...helpers}
      />
      <TopBar
        logo={<IconFolder />}
        productName="协作平台"
        items={appNavigation}
        activeKey={active}
        onNavigate={setActive}
        onHome={() => setActive('/workbench/personal')}
        user={user}
        {...helpers}
      />
    </Space>
  );
}
export function BreadcrumbExample() {
  const [active, setActive] = useState('/projects/detail');
  return (
    <AppBreadcrumb
      items={appNavigation}
      activeKey={active}
      onNavigate={setActive}
    />
  );
}
export function ResultExamples() {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      {(['403', '404', '500'] as const).map((status) => (
        <ResultPage
          key={status}
          status={status}
          onHome={() => Message.info('演示：返回首页')}
          onRetry={() => Message.success('已重新加载')}
        />
      ))}
    </Space>
  );
}
export function ShellLayoutExample() {
  const [active, setActive] = useState('/projects/list');
  return (
    <AppShell
      items={appNavigation}
      activeKey={active}
      onNavigate={setActive}
      persistKey={false}
      contentTitle="主要内容示例"
      style={{ height: 400 }}
    >
      <div style={{ padding: 24 }}>
        <WorkbenchCard title="当前页面">
          <p>页面地址：{active}</p>
          <Button onClick={() => setActive('/workbench/personal')}>
            返回工作台
          </Button>
        </WorkbenchCard>
      </div>
    </AppShell>
  );
}
