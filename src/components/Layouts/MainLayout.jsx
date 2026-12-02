import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";



function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="bg-defaultBlack flex w-28 min-[480px]:w-64 text-special-bg2 flex-col justify-between px-3 min-[480px]:px-7 py-12">
        <div>
          <div className="mb-10">
            <Logo variant="secondary" />
          </div>
          <nav>
                <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                <div className="mx-auto min-[480px]:mx-0">O</div>
                <div className="ms-3 hidden min-[480px]:block">Overview</div>
            </div>
            		<div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                  <div className="mx-auto min-[480px]:mx-0">B</div>
                  <div className="ms-3 hidden min-[480px]:block">Balances</div>
                </div>
                <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                  <div className="mx-auto min-[480px]:mx-0">T</div>
                  <div className="ms-3 hidden min-[480px]:block">Transactions</div>
                </div>
          </nav>
        </div>

        <div>
      		<div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
            <div className="mx-auto min-[480px]:mx-0">L</div>
            <div className="ms-3 hidden min-[480px]:block">Logout</div>
            </div>
            <div className="my-10 border-b border-gray-03"></div>
        	<div className="flex justify-between items-center">
              <div>Avatar</div>
              <div className="hidden min-[480px]:block">
                Username
                <br />
                View Profile
              </div>
              <div className="hidden min-[480px]:block">icon</div>
            </div>
        </div>
      </aside>

      <div className="bg-special-mainBg flex-1 flex flex-col">
        <header className="flex items-center justify-between border-b border-gray-05 px-6 py-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-bold text-2xl me-6 text-defaultBlack">Username</span>
            <span className="text-gray-03 hidden min-[480px]:block">
              May 19, 2023
            </span>
          </div>
            <div className="flex items-center gap-4">
              <div>icon</div>
              <Input backgroundColor="bg-white" border="border-white" />
            </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
