import { useHeaderBarContext } from '@components/HeaderBarContext';
import { usePanelUsers } from '@services/userQuery';
import { PanelUserDto, PanelVehicleDto } from '@shared/dist';
import { Divider, Space, Table, TableColumnsType, Tag } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useEffect } from 'react';
import PanelSendNotificationModal from './components/PanelSendNotificationModal';
dayjs.extend(relativeTime);

const PanelUsersPage: React.FC = () => {
  const { setTitle, setRightButtons } = useHeaderBarContext();
  const { data: dataUsers, isLoading } = usePanelUsers(true);

  useEffect(() => {
    setTitle('Users');
    setRightButtons(<PanelSendNotificationModal userId={null} />);
  }, []);

  const columns: TableColumnsType<PanelUserDto> = [
    {
      title: 'Action',
      fixed: 'left',
      render: (_, record) => <PanelSendNotificationModal userId={record.id} />,
    },
    {
      title: '#V',
      render: (_, record) => record.vehicles?.length,
    },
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
      title: 'Email',
      fixed: 'left',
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

  const columnsVehicle = (defaultVehicle: string): TableColumnsType<PanelVehicleDto> => [
    {
      title: 'Name',
      render: (_, record) => (
        <Space>
          {record.name}
          {defaultVehicle == record.id && <Tag color='green'>Default</Tag>}
        </Space>
      ),
    },
    {
      title: 'Fuel Type',
      render: (_, record) => record.fuelType,
    },
    {
      title: 'Disabled?',
      render: (_, record) => (record.disabled ? 'Yes' : 'No'),
    },
  ];

  return (
    <Table
      rowKey={row => row.id}
      loading={isLoading}
      columns={columns}
      dataSource={dataUsers}
      bordered
      scroll={{ x: 'max-content' }}
      expandable={{
        expandedRowRender: vehicle => (
          <Table
            rowKey={row => row.id}
            bordered
            size='small'
            pagination={false}
            columns={columnsVehicle(vehicle.defaultVehicle!)}
            dataSource={vehicle.vehicles!}
          />
        ),
      }}
    />
  );
};

export default PanelUsersPage;
