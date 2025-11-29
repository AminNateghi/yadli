import { useReminders } from '@services/reminder/reminderQuery';
import { Button, Col, Collapse, Flex, Progress, Row, Space, Spin, Typography } from 'antd';
import type { CollapseProps, ProgressProps } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { fieldAsDays, fieldAsDistance } from '@utils/commonUtils';
import EmptyReminder from './EmptyReminder';

const { Text } = Typography;

const ReminderPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data: dataReminders, isLoading, isError } = useReminders(true);

  useEffect(() => {
    setTitle(t('reminderForm.titleCreate'));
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
    '100%': '#ff7669ff',
  };

  useEffect(() => {
    if (dataReminders?.success && dataReminders.data) {
      let items: CollapseProps['items'] = [];
      dataReminders?.data?.map(reminder => {
        items.push({
          key: reminder.id,
          label: (
            <Flex
              justify='space-between'
              align='center'
            >
              {reminder.title}
              <Progress
                percent={reminder.remainingPercent}
                percentPosition={{ align: 'end' }}
                size={[150, 5]}
                strokeColor={conicColors}
                style={{ direction: 'ltr', width: 150 }}
              />
            </Flex>
          ),
          children: (
            <Row style={{ width: '100%' }}>
              <Col flex={1}>
                <Space direction='vertical'>
                  {reminder.byDistance && (
                    <Text>
                      {t('reminderForm.distanceReminding')} {fieldAsDistance(reminder.remainingDistance, t)}
                    </Text>
                  )}
                  {reminder.byTime && (
                    <Text>
                      {t('reminderForm.daysReminding')} {fieldAsDays(reminder.remainingDays, t)}
                    </Text>
                  )}
                </Space>
              </Col>
              <Col>
                <Button onClick={handleEditReminder}>Edit</Button>
              </Col>
            </Row>
          ),
        });
      });
      setDataSource(items);
    }
  }, [dataReminders]);

  // methods
  const handleNewReminder = () => {
    navigate(appRoute.page.reminderCreate);
  };

  const handleEditReminder = () => {
    navigate(appRoute.page.reminderCreate);
  };

  if (dataReminders?.data?.length === 0 && !isLoading && !isError) {
    return <EmptyReminder />;
  }

  return (
    <>
      <Spin spinning={isLoading}>
        <Collapse
          items={dataSource}
          expandIconPosition='end'
        />
      </Spin>
    </>
  );
};

export default ReminderPage;
