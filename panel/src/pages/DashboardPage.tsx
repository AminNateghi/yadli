import { usePanelUserCount } from '@services/userQuery';

const DashboardPage: React.FC = () => {
  const { data: dataUser, isLoading } = usePanelUserCount(true);

  return <>Dashboard: user count: {dataUser}</>;
};

export default DashboardPage;
