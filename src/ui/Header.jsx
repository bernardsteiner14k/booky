function Header() {
  return (
    <header className=" flex bg-gray-100 p-4 border-b border-gray-200 uppercase text-xl font-semibold justify-between  ">
      Header
      <div className="flex gap-[0.8rem]">
       username
      <span className="bg-gray-500 rounded-full w-8 h-8 justify-items-end"></span>
      </div>
    </header>
  );
}

export default Header;
