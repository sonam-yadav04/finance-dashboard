import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { FinanceProvider } from "./context/financeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <FinanceProvider>
    <App />
  </FinanceProvider>
);