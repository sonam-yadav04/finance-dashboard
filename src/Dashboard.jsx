import React,{useContext} from 'react';
import { FinanceContext } from './context/FinanceContext';
import { IndianRupee } from 'lucide-react';
import Insights from "./component/Insights";
import Charts from "./component/Charts";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
  const{state,dispatch} = useContext(FinanceContext);
  const{role,transactions} = state;
  const navigate = useNavigate();
  
console.log("STATE:", state);
console.log("TRANSACTIONS:", state?.transactions);
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <div className="dashboard">
      <div className="dashboard__topbar">
        <select
          className="dashboard__role-select"
          value={role}
          onChange={(e) => dispatch({
            type:"SET_ROLE",
            payload:e.target.value
          })}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <h1 className="dashboard__title">
        Welcome to <span className="dashboard__title span">Finance</span> Dashboard
      </h1>

  
      <div className="dashboard__cards">
        <div className='card summary-card card--cyan'>
          <div>
           <p  className='card__label '>Total Balance</p>
           <h4 className='card__value'>< IndianRupee />{balance.toFixed(2)}</h4>
           </div>
           <span className='card__icon'>⚖️</span>
           </div>
         

        
                <div className='card summary-card card--acid'>
                  <div>
                <p className='card__label '>Income</p>
                <h4 className='card__value'>< IndianRupee />{income.toFixed(2)}</h4>
              </div>
              <span className='card__icon'>📈</span>
              </div>
          
  
              <div className='card summary-card card--magenta'>
              <div>
                <p className='card__label '>Expenses</p>
                <h4 className='card__value'>< IndianRupee />{expenses.toFixed(2)}</h4>
              </div>
            
              <span className='card__icon'>📉</span>
                </div>
           
              </div>
      

    
      <div className='dashboard__actions '>
        <button
           className="btn" 
          onClick={() => navigate("/transactions")}
        >
          View Transactions →
        </button>
      </div>

      <Charts transactions={transactions} />
      <Insights transactions={transactions} />

    </div>
  );
};

export default Dashboard;