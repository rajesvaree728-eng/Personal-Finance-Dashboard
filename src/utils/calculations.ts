import type { Transaction } from "../types/finance";

export const calculateIncome=(
    Transactions:Transaction[]    
):number =>{
    return Transactions
        .filter((transaction)=> transaction.type === "income")
        .reduce((total,transaction)=>total +transaction.amount,0);
};
export const calculateExpenses=(
    transaction:Transaction[]
):number=>{
    return transaction
        .filter((transaction)=> transaction.type==="expense")
        .reduce((total,transaction)=>total+ transaction.amount,0);
};
export const calculateBalance=(
    transactions:Transaction[]
):number=>{
    const income = calculateIncome(transactions);
    const expenses = calculateExpenses(transactions);
    return income-expenses;
}
export const calculateSavings=(
    transactions:Transaction[]
):number =>{
    return calculateBalance(transactions);
};
export const calculateAvarageExpense= (
    transaction:Transaction[]
):number =>{
    const expenses = transaction.filter(
        (transaction)=>transaction.type==="expense"
    );
    if(expenses.length ===0) return 0;
    const totalExpenses = calculateExpenses(transaction);
    return totalExpenses   / expenses.length;
}
export const getTransactionsByCategory=(
    transactions:Transaction[],
    category:string
):Transaction[]=>{
    return transactions.filter(
        (transaction)=>transaction.category === category
    )
}