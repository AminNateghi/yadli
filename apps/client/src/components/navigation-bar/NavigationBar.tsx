import { useLocation, useNavigate } from 'react-router';
import { AddIcon } from '@assets/icons/AddIcon';
import { BookIcon } from '@assets/icons/BookIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/app-router';
import { Button } from 'antd';

const NavigationBar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const pathName = useLocation().pathname;

  const tabs = [
    {
      key: 'dashboard',
      title: t('navigation.dashboard'),
      icon: <BookIcon />,
      path: appRoute.tab.dashboard,
    },
    {
      key: 'vehicle',
      title: t('navigation.vehicle'),
      icon: <AddIcon />,
      path: appRoute.tab.vehicle,
    },
    {
      key: 'timeline',
      title: t('navigation.timeline'),
      icon: <HistoryIcon />,
      path: appRoute.tab.timeline,
    },
  ];

  const handleRouter = (route: string) => {
    console.log(route);

    navigate(route);
  };

  return (
     <div
      style={{
        position: 'fixed', // Fixes the bar at the bottom of the viewport
        bottom: 0, // Aligns to the bottom
        left: 0, // Aligns to the left
        width: '100%', // Takes full width
        display: 'flex', // Enables flexbox for children
        justifyContent: 'space-around', // Distributes items with space around them
        alignItems: 'center', // Vertically centers items
        backgroundColor: '#fff', // White background
        borderTop: '1px solid #f0f0f0', // Subtle border at the top
        padding: '8px 0', // Vertical padding
        boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow at the top
        zIndex: 1000, // Ensures the navigation bar stays on top of other content
      }}
    >
       {tabs.map(item => (
        // Each tab item is an Ant Design Button.
        // We style it to look like a tab, with icon and text.
        <Button
          key={item.path} // Unique key for React list rendering
          type={pathName === item.path ? 'primary' : 'text'} // 'primary' for active, 'text' for inactive
          onClick={() => handleRouter(item.path)} // Call handler on click
          style={{
            display: 'flex', // Enables flexbox for icon and text inside the button
            flexDirection: 'column', // Stacks icon and text vertically
            alignItems: 'center', // Centers icon and text horizontally
            justifyContent: 'center', // Centers icon and text vertically
            flex: 1, // Allows the button to grow and shrink, distributing space
            height: 'auto', // Adjusts height based on content
            padding: '4px 0', // Padding inside the button
            borderRadius: '8px', // Rounded corners for the button
            margin: '0 4px', // Small horizontal margin between buttons
          }}
        >
          {/* Icon for the tab */}
          <span style={{ fontSize: '20px', marginBottom: '4px' }}>
            {item.icon}
          </span>
          {/* Title for the tab */}
          <span style={{ fontSize: '12px' }}>{item.title}</span>
        </Button>
      ))}
    </div>
  );
};

export default NavigationBar;
