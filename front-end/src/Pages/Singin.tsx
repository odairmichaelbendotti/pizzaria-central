import { useState } from "react";
import Input from "../Components/Input";
import { Link } from "react-router-dom";
import type { ApiResponse } from "../types/api-response";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  console.log("Olá, Odair");

  const navigate = useNavigate();

  const signin = async () => {
    const response = await fetch(`http://localhost:5000/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data: ApiResponse = await response.json();

    if (data.status === true) {
      navigate("/");
      return;
    }
  };

  return (
    <div className="bg-[#F6F1E9] h-full flex">
      <div className="hidden md:block flex-1">
        <img src="./bg-sign.png" className="objec-cover w-full h-full" />
      </div>

      <div className="w-[504px] px-[30px] relative">
        <img src="./logo.png" className="mx-auto mt-28 md:mt-16 w-[261px]" />

        <Link to="/">
          <img
            src="./icons/arrow-left.png"
            className="absolute top-[35px] cursor-pointer"
            alt="Voltar para página inicial"
          />
        </Link>

        <div className="flex flex-col gap-2 mt-[40px] md:mt-32">
          <Input placeholder="E-mail" type="text" onChange={(e) => setEmail(e.target.value)} />
          <Input
            placeholder="Senha"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="text-[12px] md:text-sm text-right text-[#C5341E]">Esqueci minha senha</p>
        </div>

        <div className="mt-[59px]">
          <button
            className="cursor-pointer bg-[#C5341E] text-[14px] py-[10.5px] md:py-[17px] rounded-[5px] text-white w-full"
            onClick={signin}
          >
            Entrar
          </button>

          <Link to="/signup">
            <button className="cursor-pointer mt-[15px] bg-[#F6F1E9] text-[14px] py-[9px] md:py-[15px] rounded-[5px] text-[#C5341E] w-full border-[1px] border-[#C5341E] font-bold">
              Criar uma conta
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
