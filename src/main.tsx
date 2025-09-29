// import { StrictMode, useEffect } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App";
// import "./i18n";
// import { BrowserRouter } from "react-router-dom";
// import { SettingsProvider } from "./context/SettingsContext";


// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <BrowserRouter>
//     <SettingsProvider>
//       <App />
//       </SettingsProvider>
//     </BrowserRouter>
//   </StrictMode>
// );
import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import "./i18n";
import { BrowserRouter } from "react-router-dom";
import { SettingsProvider } from "./context/SettingsContext";
import { useTranslation } from "react-i18next";

function Root() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.body.setAttribute("lang", i18n.language);
  }, [i18n.language]);

  return (
    <BrowserRouter>
      <SettingsProvider>
        <App />
      </SettingsProvider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
