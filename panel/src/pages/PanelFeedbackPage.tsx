import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/HeaderBarContext';
import { usePanelFeedbacks } from '@services/panel-feedbackQuery';
import { PanelFeedbackDto } from '@shared/dist';
import { Divider, Table, TableColumnsType, Tag } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import PanelFeedbackAnswerModal from './components/PanelFeedbackAnwserModal';
import { Menu } from '@components/Menu';
dayjs.extend(relativeTime);

const PanelFeedbackPage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { data: dataFeedbacks, isLoading } = usePanelFeedbacks(true);

  useEffect(() => {
    setTitle('Feedbacks');
    setLeftButtons(<Menu />);
    setRightButtons(<></>);
  }, []);

  const columns: TableColumnsType<PanelFeedbackDto> = [
    {
      title: 'Action',
      render: (_, record) =>
        record.status !== 'Responded' && record.status !== 'Closed' && <PanelFeedbackAnswerModal id={record.id} />,
    },
    {
      title: 'User Info',
      render: (_, record) => (
        <>
          {record.user?.firstName}
          <Divider orientation='vertical' />
          {record.user?.lastName}
        </>
      ),
    },
    {
      title: 'Status',
      width: 100,
      render: (_, record) => (
        <>
          {record.status == 'Sent' && <Tag color='red'>New</Tag>}
          {record.status == 'Read' && <Tag color='orange'>Read</Tag>}
          {record.status == 'Responded' && <Tag color='green'>Responded</Tag>}
          {record.status == 'Closed' && <Tag color='default'>Closed</Tag>}
        </>
      ),
    },
    {
      title: 'Feedback',
      render: (_, record) => record.feedback.substring(0, 70) + '...',
    },
    {
      title: 'Response',
      render: (_, record) => (record.response ? record.response?.substring(0, 70) + '...' : ''),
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
      dataSource={dataFeedbacks}
      bordered
      scroll={{ x: 'max-content' }}
    />
  );
};

export default PanelFeedbackPage;
