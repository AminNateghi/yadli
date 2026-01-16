import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { Space, Typography } from 'antd';
import { useEffect, useState } from 'react';

const { Title, Text, Paragraph } = Typography;

const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [version, setVersion] = useState<string>('0.0.0');

  useEffect(() => {
    setTitle('');
    setLeftButtons(<Menu />);
    setRightButtons(<></>);
    setNavigationVisible(false);

    const fetchVersion = async () => {
      try {
        const response = await fetch('/version.json?nocache=' + Date.now());
        const data = await response.json();
        setVersion(data.version);
      } catch (error) {
        setVersion('-None-');
      }
    };

    fetchVersion();
  }, []);

  return (
    <Space
      align='center'
      orientation='vertical'
      style={{ width: '100%', padding: '0 20px' }}
    >
      <img
        src='/yadli-logo.png'
        width='100px'
      />
      <Title level={3}>{t('app.name')}</Title>
      <Text
        type='secondary'
        strong
      >
        {t('app.version')} {version}
      </Text>
      <Paragraph style={{ textAlign: 'justify' }}>{t('app.about')}</Paragraph>

      <Text>www.yad.li</Text>
    </Space>
  );
};

export default AboutPage;
