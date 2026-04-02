import "./app.css";
import React, { useState } from "react";
import TransactionTable from "./component/TransactionTable";
import Dashboard from "./Dashboard";
import transactions from "./MockData";
import Insights from "./component/Insights";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [role, setRole] = useState("admin");

  return (
    <Router>
    

      <Routes>
        <Route 
               path="/" 
              element={<Dashboard role={role} setRole={setRole} />} 
            />
        <Route path="/transactions" element={<TransactionTable role={role} />} />
       
      </Routes>
    </Router>
  );
}

export default App;