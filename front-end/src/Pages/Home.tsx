import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="flex gap-2">
      <Link to="/signin">Login</Link>
      <Link to="/signup">Cadastro</Link>
    </div>
  );
};
