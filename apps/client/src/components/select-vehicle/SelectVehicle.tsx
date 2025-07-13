import React, { useState, useEffect } from 'react';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { Button, Space, Modal, Radio } from 'antd'; // Import Ant Design components
import { IResponseUserVehicles } from '../../../../domain/src';

const DEFAULT_VEHICLE_KEY = 'default-vehicle';

export const SelectVehicle = () => {
  const [visible, setVisible] = useState(false); // State to control modal visibility
  const [selected, setSelected] = useState<IResponseUserVehicles | undefined>(undefined); // State to store the selected vehicle

  const { data, isFetching } = useVehicles(); // Custom hook to fetch vehicle data

  // useEffect hook to initialize the selected vehicle from localStorage when the component mounts
  useEffect(() => {
    const storedVehicle = localStorage.getItem(DEFAULT_VEHICLE_KEY);
    if (storedVehicle) {
      try {
        setSelected(JSON.parse(storedVehicle)); // Parse and set the stored vehicle
      } catch (e) {
        console.error("Failed to parse stored vehicle from localStorage", e);
        localStorage.removeItem(DEFAULT_VEHICLE_KEY); // Clear invalid data from localStorage
      }
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  // Handler for when a radio button is selected in the modal
  const onChange = (e: any) => {
    const value = e.target.value; // Get the value of the selected radio button
    const item = data?.find(m => m.id === value); // Find the corresponding vehicle item
    if (item) {
      setSelected(item); // Set the selected vehicle
      localStorage.setItem(DEFAULT_VEHICLE_KEY, JSON.stringify(item)); // Store the selected vehicle in localStorage
      setVisible(false); // Close the modal after selection
    }
  };

  return (
    <>
      {/* Ant Design Space component to arrange elements horizontally with spacing */}
      <Space
        align='center' // Vertically aligns items in the center
        style={{
          width: '100%', // Ensures the space component takes full width
          justifyContent: 'space-between', // Distributes items with space between them
          padding: '10px 0', // Adds vertical padding
        }}
      >
        {/* Display the name of the currently selected vehicle */}
        <div>ماشین شما: {selected?.name || 'انتخاب نشده'}</div>
        {/* Button to open the vehicle selection modal */}
        <Button
          loading={isFetching} // Shows a loading spinner if data is being fetched
          onClick={() => {
            setVisible(true); // Sets the modal visibility to true
          }}
        >
          انتخاب ماشین
        </Button>
      </Space>

      {/* Ant Design Modal component for vehicle selection */}
      <Modal
        title="انتخاب ماشین" // Title displayed at the top of the modal
        open={visible} // Controls whether the modal is visible or hidden
        onCancel={() => {
          setVisible(false); // Callback when the modal's mask is clicked or the close button is pressed
        }}
        footer={null} // Removes the default footer buttons (OK, Cancel) since selection closes the modal
        destroyOnClose // Destroys modal content on close, useful for resetting form state
        centered // Centers the modal vertically in the viewport
      >
        {/* Ant Design Radio.Group for single selection of vehicles */}
        <Radio.Group
          onChange={onChange} // Event handler for when a radio button is selected
          value={selected?.id} // The value of the currently selected radio button
          style={{ width: '100%' }} // Ensures the radio group takes full width
        >
          {/* Ant Design Space component to stack radio buttons vertically */}
          <Space direction="vertical" style={{ width: '100%' }}>
            {data?.map(item => (
              <Radio
                key={item.id} // Unique key for each radio item
                value={item.id} // The value associated with this radio button
                style={{
                  padding: '8px 0', // Vertical padding for each radio item
                  borderBottom: '1px solid #f0f0f0', // Adds a separator line between items
                  width: '100%', // Ensures the radio item takes full width for clickable area
                  display: 'flex', // Uses flexbox for alignment of content within the radio
                  alignItems: 'center', // Centers content vertically
                }}
              >
                {/* Display vehicle name and brand name */}
                {item.name}{item.brandName ? ` - ${item.brandName}` : ''}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Modal>
    </>
  );
};
