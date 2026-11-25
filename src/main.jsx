<<<<<<< HEAD
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageRegister from "./latihan/pages/PageRegister.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PageRegister />
  </StrictMode>,
=======
import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Exercise from "./Exercise.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Exercise />
  </StrictMode>
>>>>>>> 50e8b7ad5296f36b77e79305b96856de601e02f9
);
