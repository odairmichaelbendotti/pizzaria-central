import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-[#F6F1E9] w-full">
      <div className="max-w-[1440px] mx-auto">
        <Link to="/">
          <img src="./logo.png" alt="logo pizzaria central" className="w-[101px]" />
        </Link>
      </div>
    </div>
  );
};

export default Header;
