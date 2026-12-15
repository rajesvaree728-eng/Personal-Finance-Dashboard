import {   Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Transaction } from "../types/finance";
import "./expensechart.css"
interface ExpenseChartProps{
    transactions:Transaction[];
}
const COLORS = [
  "#6366f1",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#0ea5e9",
  "#a855f7",
];

const ExpenseChart=({transactions}:ExpenseChartProps)=>{
    const categoryTotals = transactions
        .filter((transaction)=>transaction.type==="expense")
        .reduce((result,transaction)=>{
            const category= transaction.category;

            result[category]=
            (result[category]||0)+ transaction.amount;
            return result ;

        },{} as Record <string, number>);
    const charData = Object.entries(categoryTotals).map(
        ([category, amount])=>({
            name:category,
            value:amount,
        })
    );
    return (
        <div className="expense-chart-container">
            <div className="expense-chart-header">
                    <h3>Expenses Overview</h3>
                    <p>Expenses by category</p>
                </div>
                {charData.length === 0 ?(
                    <p className="chart-empty">No expense data avaible.</p>
                    ):(
                        <ResponsiveContainer width="100%" height ={200}>
                            <PieChart>
                                <Pie data={charData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={90}
                                        paddingAngle={3}
                                        label>
                                        {charData.map((entry, index) => (
                                            <Cell
                                            key={entry.name}
                                            fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                        </Pie>
                                        <Tooltip
                                        formatter={(value) =>
                                            `₹${Number(value).toLocaleString("en-IN")}`
                                        }
                                        />
                                        <Legend/>
                            </PieChart>
                        </ResponsiveContainer>
                    )}
        </div>
    );
};
export default ExpenseChart;