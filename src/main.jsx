import React from "react";
import ReactDOM from "react-dom/client";
// Caminho corrigido: Volta uma pasta para a raiz e busca o InventorySystem.jsx
import InventorySystem from "../InventorySystem.jsx"; 
import "./index.css"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <InventorySystem />
  </React.StrictMode>
);