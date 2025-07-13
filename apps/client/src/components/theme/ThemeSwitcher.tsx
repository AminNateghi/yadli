import React, { useState } from 'react';
import { Button, Modal, Radio, Space } from 'antd'; // Import Ant Design components
import { THEME_MODE, useThemeContext } from './ThemeProvider'; // Assuming these paths are correct
import { useTranslation } from '@components/language-switcher/useTranslation';

export const ThemeSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const { mode, setMode } = useThemeContext(); // Get current theme mode and setter from context
  const [visible, setVisible] = useState(false); // State to control the visibility of the theme selection modal

  // Handler for when a theme radio button is selected
  const handleThemeChange = (e: any) => {
    const newMode = e.target.value as THEME_MODE; // Get the selected theme mode
    setMode(newMode); // Set the new theme mode using the context setter
    setVisible(false); // Close the modal after selection
  };

  return (
    <div>
      {/* Button to open the theme selection modal */}
      <Button
        type='text' // Use 'text' type for a less prominent button, similar to fill='none'
        onClick={() => setVisible(true)} // Opens the modal when clicked
        style={{ padding: 0 }} // Remove default padding for a cleaner look if needed
      >
        {t('theme.actionButton')}
      </Button>

      {/* Ant Design Modal component for theme selection */}
      <Modal
        title={t('theme.actionButton')} // Title of the modal, using the translation for the action button
        open={visible} // Controls the visibility of the modal
        onCancel={() => setVisible(false)} // Callback when the modal's mask is clicked or the close icon is pressed
        footer={
          // Custom footer with a single "Close" button
          <Button key="close" onClick={() => setVisible(false)}>
            {t('app.close')}
          </Button>
        }
        destroyOnClose // Destroys modal content on close, useful for resetting state if needed
        centered // Centers the modal vertically on the screen
      >
        {/* Ant Design Radio.Group for single selection of theme modes */}
        <Radio.Group
          onChange={handleThemeChange} // Event handler for when a radio button is selected
          value={mode} // The currently selected theme mode
          style={{ width: '100%' }} // Ensures the radio group takes full width
        >
          {/* Ant Design Space component to stack radio buttons vertically */}
          <Space direction='vertical' style={{ width: '100%' }}>
            {/* Radio button for 'light' theme */}
            <Radio value='light' style={{ padding: '8px 0' }}>{t('theme.light')}</Radio>
            {/* Radio button for 'dark' theme */}
            <Radio value='dark' style={{ padding: '8px 0' }}>{t('theme.dark')}</Radio>
            {/* Radio button for 'auto' theme */}
            <Radio value='auto' style={{ padding: '8px 0' }}>{t('theme.auto')}</Radio>
          </Space>
        </Radio.Group>
      </Modal>
    </div>
  );
};
