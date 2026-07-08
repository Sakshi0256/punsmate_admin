const Header = () => {
  return (
    <header className="h-20 border-b border-[#2A2A2A] bg-[#161616] flex items-center justify-between px-8">
      <div>
        <h2 className="text-2xl text-white font-semibold">
          Dashboard
        </h2>
        <p className="text-gray-400 text-sm">
          Welcome back 👋
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[#D62828] flex items-center justify-center text-white font-bold">
          A
        </div>

        <div>
          <h4 className="text-white font-medium">
            Clinic Admin
          </h4>

          <p className="text-gray-400 text-sm">
            admin@pabsmed.com
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;