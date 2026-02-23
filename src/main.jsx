import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./app/router/AppRouter";

import AuthProvider from "./app/providers/AuthProvider";
import LanguageProvider from "./app/providers/LanguageProvider";
import ThemeProvider from "./app/providers/ThemeProvider";

import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);