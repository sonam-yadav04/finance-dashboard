
import React, { useState } from "react";
import TransactionTable from "./component/TransactionTable";
import Dashboard from "./Dashboard";
import "./finance.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [role, setRole] = useState("admin");

  return (
    <Router>
    

      <Routes>
        <Route 
               path="/" 
              element={<Dashboard role={role}  />} 
            />
        <Route path="/transactions" element={<TransactionTable role={role} setRole={setRole} />} />
       
      </Routes>
    </Router>
  );
}

export default App;