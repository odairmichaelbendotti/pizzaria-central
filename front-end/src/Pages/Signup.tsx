import { useState } from "react";
import Input from "../Components/Input";
import { Link } from "react-router-dom";
import { estadosBrasil } from "../utils/estados";

const SignUp = () => {
  const [step, setStep] = useState(0);
  const [estado, setEstado] = useState<string>("Estado");

  const handleSearchCep = async (cep: string) => {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    console.log(data);
  };

  return (
    <div className="bg-[#F6F1E9] h-full flex">
      <div className="hidden md:block flex-1">
        <img src="./bg-sign.png" className="objec-cover w-full h-full" />
      </div>

      <div className="w-[504px] px-[30px] relative">
        <img src="./logo.png" className="mx-auto md:mt-10 w-[261px]" />

        {step === 1 ? (
          <img
            src="./icons/arrow-left.png"
            className="absolute top-[35px] cursor-pointer"
            alt="Voltar para página inicial"
            onClick={() => setStep(0)}
          />
        ) : (
          <Link to="/">
            <img
              src="./icons/arrow-left.png"
              className="absolute top-[35px] cursor-pointer"
              alt="Voltar para página inicial"
            />
          </Link>
        )}

        {step === 0 && (
          <div className="flex flex-col gap-2 md:mt-14">
            <Input type="text" placeholder="Nome completo" />
            <Input type="email" placeholder="E-mail" />
            <Input type="password" placeholder="Senha" />
            <Input type="password" placeholder="Confirme sua senha" />
            <Input type="date" placeholder="Data de nascimento" />
            <Input type="tel" placeholder="55 + (47) 9 9643-9372" />
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-2 md:mt-14">
            <Input type="text" placeholder="CEP" onBlur={(e) => handleSearchCep(e.target.value)} />
            <select
              className="appearance-none py-[12px] md:py-[17px] w-full text-[#A7A7A7] rounded-[5px] bg-[#FBF9F6] px-[16px] outline-[#CB3422] focus:text-black text-[14px]"
              onChange={(e) => setEstado(e.target.value)}
            >
              <option value={estado} defaultChecked>
                {estado}
              </option>

              {estadosBrasil.map((estado) => (
                <option value={estado} defaultChecked>
                  {estado}
                </option>
              ))}
            </select>
            <Input type="text" placeholder="Cidade" />
            <Input type="text" placeholder="Bairro" />
            <Input type="text" placeholder="Número" />
            <Input type="text" placeholder="Referência" />
            <Input type="text" placeholder="Complemento" />
          </div>
        )}

        <div className="mt-[48px]">
          {step === 0 ? (
            <button
              className="cursor-pointer bg-[#C5341E] text-[14px] py-[10.5px] md:py-[17px] rounded-[5px] text-white w-full"
              onClick={() => setStep(1)}
            >
              Próxima etapa
            </button>
          ) : (
            <button className="cursor-pointer bg-[#C5341E] text-[14px] py-[10.5px] md:py-[17px] rounded-[5px] text-white w-full">
              Criar conta
            </button>
          )}

          <Link to="/signin">
            <button className="cursor-pointer mt-[15px] bg-[#F6F1E9] text-[14px] py-[9px] md:py-[15px] rounded-[5px] text-[#C5341E] w-full border-[1px] border-[#C5341E] font-bold">
              Já tenho uma conta
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
