import { useEffect, useState } from 'react';

import { Button, CheckList, Popup, Space } from 'antd-mobile';
import { useVehicles } from '@services/vehicle/vehicleQuery';

const VehiclePage: React.FC = () => {

  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<number>();

  const {data, isFetching} = useVehicles()

  useEffect(() => {

  }, []);

  const handleSelect = (value: number) => {
    // const item = data?.
  };

  if (!data) {
    return <div>No accounts found.</div>;
  }

  return (
    <>
      <Space align='center'>
        <Button
          loading={isFetching}
          onClick={() => {
            setVisible(true);
          }}
        >
          انتخاب ماشین
        </Button>
        <div>car selected: {selected}</div>
      </Space>

      <Popup
        visible={visible}
        onMaskClick={() => {
          setVisible(false);
        }}
        destroyOnClose
      >
        <div>
          <CheckList
            defaultValue={selected ? [selected] : []}
            onChange={val => {
              setSelected(Number(val[0]));
              console.log(val[0]);

              setVisible(false);
            }}
          >
            {data?.map((item: any) => (
              <CheckList.Item
                key={item.id}
                value={item.id}
              >
                {item.name} | {item.brandName}
              </CheckList.Item>
            ))}
          </CheckList>
        </div>
      </Popup>
    </>
  );
};

export default VehiclePage;
