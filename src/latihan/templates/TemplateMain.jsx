import AtomIcon from "../atoms/AtomIcon";

const TemplateMain = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-14 shrink-0 bg-black text-white sm:w-56">
        <div className="p-2 text-center text-md sm:text-3xl">LOGO</div>
        <nav>
          <div className="flex items-center">
            <div className="border p-2">
              <AtomIcon.Home />
            </div>
            <div className="hidden border px-4 py-2 sm:block">Menu 1</div>
          </div>
          <div className="flex items-center">
            <div className="border p-2">
              <AtomIcon.Overview />
            </div>
            <div className="hidden border px-4 py-2 sm:block">Menu 2</div>
          </div>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-2">{children}</main>
    </div>
  );
};

export default TemplateMain;
