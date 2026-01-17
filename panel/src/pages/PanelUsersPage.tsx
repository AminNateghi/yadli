import { useHeaderBarContext } from '@components/HeaderBarContext';
import { usePanelUsers } from '@services/userQuery';
import { PanelUserDto } from '@shared/dist';
import { Divider, Table, TableColumnsType } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useEffect } from 'react';
dayjs.extend(relativeTime);

const PanelUsersPage: React.FC = () => {
  const { setTitle } = useHeaderBarContext();
  const { data: dataUsers, isLoading } = usePanelUsers(true);

  useEffect(() => {
    setTitle('Users');
  }, []);

  const columns: TableColumnsType<PanelUserDto> = [
    {
      title: 'First Name',
      render: (_, record) => (
        <>
          {record.firstName}
          <Divider orientation='vertical' />
          {record.lastName}
        </>
      ),
    },
    {
      title: 'Display Name',
      render: (_, record) => record.displayName,
    },
    {
      title: 'Vehicle Count',
      render: (_, record) => record.vehicles?.length,
    },
    {
      title: 'Email',
      render: (_, record) => record.email,
    },
    {
      title: 'Email Confirmed?',
      render: (_, record) => (record.emailConfirmed ? 'Yes' : 'No'),
    },
    {
      title: 'Mobile',
      render: (_, record) => record.mobile,
    },
    {
      title: 'Mobile Confirmed?',
      render: (_, record) => (record.mobileConfirmed ? 'Yes' : 'No'),
    },
    {
      title: 'Disabled?',
      render: (_, record) => (record.disabled ? 'Yes' : 'No'),
    },
    {
      title: 'Default Lang.',
      render: (_, record) => record.defaultLanguage,
    },
    {
      title: 'Default Theme',
      render: (_, record) => record.defaultTheme,
    },
    {
      title: 'UpdatedAt',
      render: (_, record) => dayjs(record.updatedAt).toNow(),
    },
    {
      title: 'CreatedAt',
      render: (_, record) => dayjs(record.createdAt).toNow(),
    },
  ];

  return (
    <Table
      rowKey={row => row.id}
      loading={isLoading}
      columns={columns}
      dataSource={dataUsers}
      scroll={{ x: 'max-content' }}
    />
  );
};

export default PanelUsersPage;
