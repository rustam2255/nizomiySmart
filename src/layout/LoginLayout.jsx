import logo from "/logo.png";
const LoginLayout = ({ children }) => {
  return (
    <>
      <div className="flex items-center">
        <div className="bg-slate-800 relative flex items-center justify-center h-screen w-[40%]">
          <img src={logo} alt="Logo" />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-md text-center  font-bold">
              Nizomiy nomidagi
              O'ZBEKISTON MILLIY<br />
              pedagogika universiteti
            </h1>
          </div>
        </div>
        <div className="w-[60%] h-screen flex items-center justify-center">
          {children}
        </div>
      </div>
      <div className="fixed flex gap-[6px] items-center z-10 bottom-5 right-16">
        <img className="w-[55px]" src={logo} alt="" />
      </div>
    </>
  );
};

export default LoginLayout;
