import { useReminders } from '@services/reminderQuery';
import { Button, Col, Collapse, Flex, Progress, Row, Space, Spin, Tag, Typography } from 'antd';
import type { CollapseProps, ProgressProps } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { fieldAsDistance } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import EmptyReminder from './EmptyReminder';

const { Text } = Typography;

const ReminderPage: React.FC = () => {
  const navigate = useNavigate();
  const [animationRef] = useAutoAnimate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data, isLoading, isError } = useReminders(true);

  useEffect(() => {
    setTitle(t('reminderForm.titleList'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        variant='outlined'
        onClick={() => handleNewReminder()}
      >
        {t('message.add')}
      </Button>
    );
  }, []);

  const conicColors: ProgressProps['strokeColor'] = {
    '0%': '#87d068',
    '75%': '#ffe58f',
    '100%': '#e04031ff',
  };

  useEffect(() => {
    if (data?.success && data.data) {
      let items: CollapseProps['items'] = [];
      data?.data?.map(reminder => {
        items.push({
          key: reminder.id,
          label: (
            <Flex
              justify='space-between'
              align='center'
            >
              {reminder.title}

              <Space>
                {reminder.status.shouldNotify && (
                  <Tag
                    color='green'
                    variant='outlined'
                  >
                    {t('message.new')}
                  </Tag>
                )}
                <Progress
                  percent={reminder.status.kmProgress}
                  percentPosition={{ align: 'end' }}
                  size={[100, 5]}
                  strokeColor={conicColors}
                  style={{ direction: 'ltr', width: 100, fontSize: 10 }}
                  showInfo={false}
                />
              </Space>
            </Flex>
          ),
          children: (
            <Row style={{ width: '100%' }}>
              <Col flex={1}>
                <Space orientation='vertical'>
                  <>
                    {reminder.intervalKm! > 0 && (
                      <Text>
                        {reminder.status.kmRemaining >= 0
                          ? t('reminderForm.distanceReminding')
                          : t('reminderForm.distancePassed')}{' '}
                        {fieldAsDistance(reminder.status.kmRemaining, t)}
                      </Text>
                    )}
                    {reminder.status.dueDate && reminder.status.daysRemaining! > 0 && (
                      <Text>
                        {t('reminderForm.daysReminding')} {reminder.status.daysRemaining!}
                      </Text>
                    )}
                  </>
                </Space>
              </Col>
              <Col>
                <Space>
                  <Button
                    size='small'
                    onClick={() => handleCompleteReminder(reminder.id)}
                  >
                    {t('reminderForm.isDone')}
                  </Button>
                  <Button
                    size='small'
                    onClick={() => handleEditReminder(reminder.id)}
                  >
                    {t('message.edit')}
                  </Button>
                </Space>
              </Col>
            </Row>
          ),
        });
      });
      setDataSource(items);
    }
  }, [data]);

  // methods
  const handleNewReminder = () => {
    navigate(appRoute.page.reminderCreate);
  };

  const handleEditReminder = (id: string) => {
    navigate(appRoute.page.reminderUpdate.replace(':id', id));
  };

  const handleCompleteReminder = (id: string) => {
    navigate(appRoute.page.reminderComplete.replace(':id', id));
  };

  if (data?.data?.length === 0 && !isLoading && !isError) {
    return <EmptyReminder />;
  }

  return (
    <>
      <SelectVehicle />

      <Spin spinning={isLoading}>
        <Collapse
          ref={animationRef}
          items={dataSource}
          expandIconPlacement='end'
        />
      </Spin>
    </>
  );
};

export default ReminderPage;
