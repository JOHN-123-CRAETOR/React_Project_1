import React, {useState} from 'react';

export default function Expenses(){

const [expenses, setExpenses] = useState([]);
const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [category, setCategory] = useState("Food");
const [filter, setFilter] = useState("All");

function handleAddExpense(){
    if(title.trim() === "" && amount.trim() === ""){
        window.alert("Please fill both the title and the amount inputs");
        return;
    }
    if(title.trim() === "" ){
         window.alert("Please fill the title input");
         return;
    }
    if(amount.trim() === ""){
        window.alert("Please fill the amount input");
        return;
    }

    if(isNaN(amount) || Number(amount) <= 0 ) {
        window.alert("Please enter a valid positive number");
        return;
    }

    const newExpenses = {
        id: Date.now(),
        title,
        amount: parseFloat(amount),
        category,
        date: new Date().toLocaleDateString()

    }

    setExpenses([...expenses, newExpenses]);
    setTitle("");
    setAmount("");
    setCategory("Food");

}

const filteredExpenses = filter === "All" ? 
                            expenses:
                            expenses.filter((expense) => expense.category === filter);
function removeExpense(id){
    const removeBtn = expenses.filter((expense) => expense.id !== id);
    setExpenses(removeBtn);
}

const total = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

function clearAll(){
    setExpenses([]);
}



    return(<div>
        <p>💰💹My Expenses</p>
        <div>
        <input 
        type="text"
        placeholder="Enter title (e.g. Launch)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}/>
        <input 
        type="number"
        placeholder="Amount (e.g. 25)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}/>
        <select 
        className="select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}>

            <option>Food</option>
             <option>Entertainment</option>
            <option>Transport</option>
            <option>Others</option>
        </select>
        <button className="add-Btn"
        onClick={handleAddExpense}>Add Expense</button>
        </div>
        <div className="filter">
            <b>Filter by Category: </b>
        <select 
        className="select"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Food</option>
            <option>Entertainment</option>
            <option>Transport</option>
            <option>Others</option>
        </select>
        </div>
        <div>
                    {filteredExpenses.length === 0 ? (<p>No expenses yet, Add one!</p>) : (
            <table className="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody >
                    {filteredExpenses.map((expense, index) => (
                    <tr key={expense.id} className="table-body">
                        <td>{index + 1}</td>
                        <td>{expense.title}</td>
                        <td>{expense.amount.toFixed(2)}</td>
                        <td>{expense.category}</td>
                        <td>{expense.date}</td>
                        <td 
                        className="remove-Btn"
                        onClick={() => removeExpense(expense.id)}>Remove</td>
                    </tr>))}
                </tbody>
            </table>
        )}
        </div>
        <div>
            {filteredExpenses.length > 0 && (
                <>
                <h3>Total: GHS {total.toFixed(2)}</h3>
                <button 
                className="clear-Btn"
                onClick={clearAll}>Clear All</button>
                </>
            )}
        </div>    
           </div>);
}