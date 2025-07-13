import React from 'react';
import { Outlet } from 'react-router';
import { Layout, Flex } from 'antd'; // Import Layout and Flex from Ant Design
import { useHeaderBarContext } from '../../components/header-bar/HeaderBarContext'; // Assuming this path is correct
import NavigationBar from '../../components/navigation-bar/NavigationBar'; // Assuming this path is correct

const { Header, Content, Footer } = Layout; // Destructure Header, Content, and Footer from Layout

const MainLayout: React.FC = () => {
  // Destructure header content from the HeaderBarContext
  const { title, leftButtons, rightButtons } = useHeaderBarContext();

  return (
    // Use Ant Design's Layout component for the overall page structure.
    // minHeight: '100vh' ensures the layout takes at least the full viewport height.
    // The 'flexDirection: "column"' and 'overflowX: "hidden"' are now handled by Ant Design's Layout defaults
    // or can be applied to individual Layout components if needed.
    <Layout style={{ minHeight: '100vh' }}>
      {/*
        Header component from Ant Design.
        This replaces the antd-mobile NavBar.
        We use Ant Design's Flex component for precise alignment of header elements.
        - justify: 'space-between' to push left buttons, title, and right buttons apart.
        - align: 'center' to vertically center all items.
        - backgroundColor: '#fff' sets a white background for the header.
        - padding: '0 20px' provides horizontal padding.
        - borderBottom: '1px solid #f0f0f0' adds a subtle separator line.
      */}
      <Header
        style={{
          padding: '0 20px', // Horizontal padding
          backgroundColor: '#fff', // White background
          borderBottom: '1px solid #f0f0f0', // Subtle border at the bottom
          height: 'auto', // Allow height to adjust based on content
          lineHeight: 'normal', // Reset line height for better vertical alignment
        }}
      >
        <Flex justify="space-between" align="center" style={{ width: '100%', height: '100%' }}>
          {/* Left section for buttons */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {leftButtons}
          </div>

          {/* Center section for the title */}
          <div style={{ fontSize: '18px', fontWeight: 'bold', flexShrink: 0 }}>
            {title}
          </div>

          {/* Right section for buttons */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {rightButtons}
          </div>
        </Flex>
      </Header>

      {/*
        Content component from Ant Design.
        This will contain the main content of your layout, rendered by <Outlet />.
        - padding: '10px' adds spacing around the content.
        - overflowY: 'auto' allows vertical scrolling if content exceeds height.
        - flex: 1 ensures this content area expands to fill available vertical space.
      */}
      <Content
        style={{
          padding: '10px',
          flex: 1, // Allows content to grow and take available space
          overflowY: 'auto', // Enables vertical scrolling if content overflows
          backgroundColor: '#f0f2f5', // Optional: a light background for content area
        }}
      >
        <Outlet />
      </Content>

      {/*
        Footer component from Ant Design.
        This replaces the div containing the NavigationBar.
        - padding: '0px' to let the NavigationBar handle its own padding.
        - borderTop: '1px solid #f0f0f0' adds a subtle separator line.
        - backgroundColor: '#fff' sets a white background.
      */}
      <Footer
        style={{
          padding: '0px', // NavigationBar will handle its own padding
          borderTop: '1px solid #f0f0f0', // Subtle border at the top
          backgroundColor: '#fff', // White background
        }}
      >
        <NavigationBar />
      </Footer>
    </Layout>
  );
};

export default MainLayout;
