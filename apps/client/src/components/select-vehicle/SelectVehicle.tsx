import { useState } from 'react';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { Button, CheckList, Popup, Space } from 'antd-mobile';
import { IResponseUserVehicles } from '../../../../domain/src';

const DEFAULT_VEHICLE_KEY = 'default-vehicle';

export const SelectVehicle = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<IResponseUserVehicles>();

  const { data, isFetching } = useVehicles();

  const onChange = (value: string) => {
    const item = data?.find(m => m.id == value);
    if (item) {
      setSelected(item);
      localStorage.setItem(DEFAULT_VEHICLE_KEY, JSON.stringify(item));
      setVisible(false);
    }
  };

  return (
    <>
      <Space align='center' justify='between' style={{width: '100%'}}>
        <div>ماشین شما: {selected?.name}</div>
        <Button
          loading={isFetching}
          onClick={() => {
            setVisible(true);
          }}
        >
          انتخاب ماشین
        </Button>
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
            defaultValue={selected ? [selected.id] : []}
            onChange={val => onChange(val[0].toString())}
          >
            {data?.map(item => (
              <CheckList.Item
                key={item.id}
                value={item.id}
              >
                {item.name}{item.brandName ? ` - ${item.brandName}` : ''}
              </CheckList.Item>
            ))}
          </CheckList>
        </div>
      </Popup>
    </>
  );
};
