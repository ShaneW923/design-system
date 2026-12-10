import { SettingsSession } from '../settings/SettingsSession';
import { useState, type CSSProperties } from 'react';
import { Message } from '@ds/react-arco';
import { BasicTablePage } from '../table/BasicTablePage';
import { KanbanPage } from '../views/KanbanPage';
import { CardListPage } from '../views/CardListPage';
import { DetailPage } from '../detail/DetailPage';
import { ApprovalDetailPage } from '../detail/ApprovalDetailPage';
import { CompositeListPage } from '../list/CompositeListPage';
import { ArticleListPage } from '../list/ArticleListPage';
import { PersonalWorkbenchPage } from '../workbench/PersonalWorkbenchPage';
import { TeamWorkbenchPage } from '../workbench/TeamWorkbenchPage';
import { FormPage } from '../form/FormPage';
import { PersonalSettingsPage } from '../settings/PersonalSettingsPage';
import { SystemSettingsPage } from '../settings/SystemSettingsPage';
import { personalItems, systemItems } from '../settings/model';
import { DataOverviewPage } from '../dashboard/DataOverviewPage';
import { MetricAnalysisPage } from '../dashboard/MetricAnalysisPage';
import {
  dashboardQuery,
  readDashboard,
  type DashboardValue,
} from '../dashboard/model';
import { AppShell, type AppShellProps } from './blocks/AppShell';
import { UserMenu, type ShellThemePreference } from './blocks/UserMenu';
import { NotificationPopover } from './blocks/NotificationPopover';
import { ResultPage } from './blocks/ResultPage';
import { useHashNavigation } from './useHashNavigation';
import { appNavigation, makeNotifications } from './data';
export interface AppShellDemoProps {
  layout?: AppShellProps['layout'];
  variant?: AppShellProps['variant'];
  initialKey?: string;
  syncHash?: boolean;
  persistKey?: string | false;
  themePreference?: ShellThemePreference;
  onThemeChange?: (mode: ShellThemePreference) => void;
  className?: string;
  style?: CSSProperties;
}
export function AppShellDemo({
  layout,
  variant,
  initialKey = '/workbench/personal',
  syncHash = true,
  persistKey,
  themePreference,
  onThemeChange,
  className,
  style,
}: AppShellDemoProps) {
  const {
    activeKey: address,
    navigate,
    onDirtyChange,
  } = useHashNavigation(initialKey, syncHash);
  const legacyPath = address.split('?')[0];
  const activeKey =
    legacyPath === '/members'
      ? '/settings/system/members'
      : legacyPath === '/settings'
        ? '/settings/system/team'
        : legacyPath === '/data'
          ? '/data/overview'
          : address.split('?')[0];
  const dashboard = readDashboard(address);
  const updateDashboard = (value: DashboardValue, metric = dashboard.metric) =>
    void navigate(`${activeKey}?${dashboardQuery(value, metric)}`);
  const dashboardProps = {
    value: dashboard.value,
    metric: dashboard.metric,
    onChange: updateDashboard,
    onMetricChange: (metric: string) =>
      updateDashboard(dashboard.value, metric),
    syncUrl: false,
  };
  const [notifications, setNotifications] = useState(makeNotifications);
  const [failed, setFailed] = useState(true);
  const home = () => {
    void navigate('/workbench/personal');
  };
  const pages: Record<string, React.ReactNode> = {
    '/workbench/personal': <PersonalWorkbenchPage />,
    '/workbench/team': <TeamWorkbenchPage />,
    '/projects/list': <BasicTablePage />,
    '/projects/board': <KanbanPage />,
    '/approvals/records': <CardListPage />,
    '/projects/contracts': <CompositeListPage syncUrl={false} />,
    '/projects/detail': <DetailPage />,
    '/approvals': <ApprovalDetailPage style={{ height: '100%' }} />,
    '/knowledge/articles': <ArticleListPage syncUrl={false} />,
    '/form': (
      <FormPage
        embedded
        onDirtyChange={onDirtyChange}
        onBack={() => navigate('/projects/list')}
      />
    ),
    '/security': <ResultPage status="403" onHome={home} />,
    '/data/overview': failed ? (
      <ResultPage status="500" onRetry={() => setFailed(false)} />
    ) : (
      <DataOverviewPage
        {...dashboardProps}
        onAnalysis={(_, query) => void navigate(`/data/analysis?${query}`)}
      />
    ),
    '/data/analysis': (
      <MetricAnalysisPage
        {...dashboardProps}
        onBack={() =>
          void navigate(
            `/data/overview?${dashboardQuery(dashboard.value, dashboard.metric)}`,
          )
        }
      />
    ),
  };
  const isPersonalSettings = activeKey.startsWith('/settings/personal/');
  const isSystemSettings = activeKey.startsWith('/settings/system/');
  const settingsItems = isPersonalSettings ? personalItems : systemItems;
  const settingsRoot = isPersonalSettings
    ? '/settings/personal'
    : '/settings/system';
  const navigationItems = appNavigation.map((item) =>
    item.key === '/settings/system/team' && isSystemSettings
      ? { ...item, key: activeKey }
      : item,
  );
  const settingBreadcrumbs =
    isPersonalSettings || isSystemSettings
      ? [
          {
            key: settingsRoot,
            label: isPersonalSettings ? '个人设置' : '系统设置',
            children: settingsItems.map((item) => ({
              key: settingsRoot + '/' + item.key,
              label: item.label,
            })),
          },
        ]
      : undefined;
  const settingsProps = {
    activeKey: address.startsWith('/settings/') ? address : activeKey,
    onNavigate: navigate,
    onDirtyChange,
    syncHash,
  };
  const settingsPage = isPersonalSettings ? (
    <PersonalSettingsPage
      {...settingsProps}
      themePreference={themePreference}
      onThemeChange={onThemeChange}
    />
  ) : isSystemSettings ? (
    <SystemSettingsPage {...settingsProps} />
  ) : undefined;
  return (
    <SettingsSession>
      <AppShell
        items={navigationItems}
        breadcrumbItems={settingBreadcrumbs}
        activeKey={activeKey}
        onNavigate={navigate}
        layout={layout}
        variant={variant}
        persistKey={persistKey}
        className={className}
        style={style}
        contained={activeKey === '/form' || activeKey === '/approvals'}
        contentTitle={
          activeKey === '/form'
            ? '新建客户'
            : activeKey === '/projects/detail'
              ? '项目详情'
              : undefined
        }
        user={
          <UserMenu
            name="林一"
            department="协作团队"
            account="lin.yi"
            role="项目负责人"
            theme={themePreference}
            onThemeChange={onThemeChange}
            helpHref="https://shanew923.github.io/design-system/"
            onProfile={() => void navigate('/settings/personal/profile')}
            onSettings={() => void navigate('/settings/personal/security')}
          />
        }
        onHelp={() => Message.info('演示：帮助中心')}
        onSettings={() => void navigate('/settings/system/team')}
        notifications={
          <NotificationPopover
            items={notifications}
            onRead={(id) =>
              setNotifications((all) =>
                all.map((item) =>
                  item.id === id ? { ...item, read: true } : item,
                ),
              )
            }
            onReadAll={() =>
              setNotifications((all) =>
                all.map((item) => ({ ...item, read: true })),
              )
            }
            onViewAll={() => navigate('/knowledge/articles')}
          />
        }
      >
        <div key={activeKey} className="ds-shell-route">
          {settingsPage ?? pages[activeKey] ?? (
            <ResultPage status="404" onHome={home} />
          )}
        </div>
      </AppShell>
    </SettingsSession>
  );
}
