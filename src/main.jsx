import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { GameProvider } from "./context/GameContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <GameProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(11, 16, 35, 0.88)",
              color: "#e2e8f0",
              border: "1px solid rgba(103, 232, 249, 0.25)"
            }
          }}
        />
      </GameProvider>
    </BrowserRouter>
  </React.StrictMode>
);
