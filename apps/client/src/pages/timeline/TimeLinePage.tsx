import { BellIcon } from "@assets/icons/BellIcon";
import { useHeaderBarContext } from "@components/header-bar/HeaderBarContext";
import { Menu } from "@components/menu/Menu";
import { useEffect } from "react";

const TimeLinePage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

    useEffect(() => {
      setTitle('timeline');
      setLeftButtons(<Menu />);
      setRightButtons(<BellIcon />);
    }, []);

  return <>TimeLine Page</>;
};

export default TimeLinePage;
