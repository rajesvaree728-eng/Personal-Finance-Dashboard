import { useState } from "react"
import type { Transaction } from "../types/finance"
import { intialTransactions } from "../data/intialdata"

const useTransactions = () =>{
    const[ transactions, setTransactions]= 
    useState<Transaction[]>(intialTransactions);

    const addTransaction = (newTransaction: Transaction)=>{
        setTransactions((prevTransactions)=>[
            ...prevTransactions,
            newTransaction,
        ]);
    };
    const deleteTransaction= (id: number)=>{
        setTransactions((prevTransactions)=>
            prevTransactions.filter((transaction)=>transaction.id !==id)
        );
    };
    const updateTransaction = (updatedTransaction:Transaction)=>{
        setTransactions((prevTransactions)=>
            prevTransactions.map((transaction)=>
                transaction.id=== updatedTransaction.id
                ? updatedTransaction
                : transaction    
            )
        );
    }
    return {
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
    };
};
export default useTransactions;