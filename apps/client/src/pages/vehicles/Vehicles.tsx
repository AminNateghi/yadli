import { useVehicles } from '@services/vehicle/vehicleQuery';
import { List, SpinLoading } from 'antd-mobile';

const Vehicles: React.FC = () => {
  // queries
  const { data, isFetching } = useVehicles();

  const handleClick = (id: string) => {
    console.log(id);
  };

  if (isFetching) return <SpinLoading />;

  return (
    <List
      mode='card'
      header='خودروهای ثبت شده'
    >
      {data?.map(vehicle => (
        <List.Item
          extra={vehicle.brandName}
          onClick={() => handleClick(vehicle.id)}
        >
          {vehicle.name}
        </List.Item>
      ))}
    </List>
  );
};

export default Vehicles;
