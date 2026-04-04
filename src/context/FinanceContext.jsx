import {createContext,useReducer} from 'react';
import FinanceReducer from './FinanceReducer';
import {initialState} from './initialState';
import mockTransactions from '../MockData';
 export const  FinanceContext = createContext();

export const FinanceProvider = ({children})=>{

const[state, dispatch] = useReducer(FinanceReducer,{
    ...initialState,
    transactions:mockTransactions
});

return(
    <FinanceContext.Provider
    value={{
       state, dispatch
    }}>
        {children}
    </FinanceContext.Provider>
);

};
