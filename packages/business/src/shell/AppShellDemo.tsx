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
import { WorkbenchCard } from '../workbench/blocks/WorkbenchCard';
import { MetricValue } from '../workbench/blocks/MetricValue';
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
  const { activeKey, navigate, onDirtyChange } = useHashNavigation(
    initialKey,
    syncHash,
  );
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
    '/settings': <ResultPage status="403" onHome={home} />,
    '/data': failed ? (
      <ResultPage status="500" onRetry={() => setFailed(false)} />
    ) : (
      <div className="ds-shell-placeholder">
        <h1 className="ds-text-title-large">数据概览</h1>
        <WorkbenchCard title="团队数据">
          <MetricValue label="已完成任务" value={186} unit="项" />
          <p className="ds-shell-muted">
            已重新加载。本页为框架重试演示，完整数据概览按下一轮计划实现。
          </p>
        </WorkbenchCard>
      </div>
    ),
    '/members': (
      <div className="ds-shell-placeholder">
        <h1 className="ds-text-title-large">成员管理</h1>
        <WorkbenchCard title="成员信息">
          <p>本轮用于展示页面导航，成员管理将在接入业务时替换。</p>
        </WorkbenchCard>
      </div>
    ),
  };
  return (
    <AppShell
      items={appNavigation}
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
          onProfile={() => Message.info('演示：个人中心')}
          onSettings={() => Message.info('演示：账号设置')}
        />
      }
      onHelp={() => Message.info('演示：帮助中心')}
      onSettings={() => Message.info('演示：账号设置')}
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
        {pages[activeKey] ?? <ResultPage status="404" onHome={home} />}
      </div>
    </AppShell>
  );
}
