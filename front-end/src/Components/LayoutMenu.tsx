import { Outlet } from "react-router-dom";
import Header from "./Header";

const LayoutMenu = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default LayoutMenu;
