import React, { useContext } from "react";
import Logo from "../Elements/Logo";
import { ThemeContext } from "../../themeContext";

function AuthLayout(props) {
    const { children } = props;
    const { theme } = useContext(ThemeContext);

  return (
    <>
    <main 
    className={`min-h-screen ${theme.name} bg-special-mainBg flex justify-center items-center`}>
      {/* container start */}
      <div className="w-full max-w-sm">
      <Logo />
      { children }
      </div>
      {/* container end */}
    </main>
    </>
  );
}

export default AuthLayout;
