// Para pegar o React.InputHTMLAttributes<HTMLInputElement> basta criar uma propriedade no input e passar o mouse sobre ela

const Input = ({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}
      className="py-[12px] md:py-[17px] w-full text-[#A7A7A7] rounded-[5px] bg-[#FBF9F6] px-[16px] outline-[#CB3422] focus:text-black text-[14px]"
    />
  );
};

export default Input;
