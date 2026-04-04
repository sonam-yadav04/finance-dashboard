
  const FinanceReducer =(state,action)=>{
   switch(action.type){
    case "SET_ROLE":
          return{ ...state, role:action.payload }
    case "SET_FILTER":
        return{
            ...state,
            filters:{...state.filters, ...action.payload}}
        
     case "ADD_TRANSACTION":
        return{...state, transactions:[...state.transactions, action.payload]}
   
   case "DELETE_TRANSACTION":
       return{ 
        ...state,
        transactions:state.transactions.filter(
            (t)=>t.id !== action.payload
        ),
             
       };
       default:return state;
    };    

   }

 export default FinanceReducer;