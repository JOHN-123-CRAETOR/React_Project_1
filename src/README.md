const fruits = [{id: 1, name: "orange", calories: 95}, 
                {id: 2, name: "pine-apple", calories: 45}, 
                {id: 3, name: "banana", calories: 105}, 
                {id: 4, name: "mango", calories: 159}, 
                {id: 5, name: "straw-berry", calories: 37}];


// fruits.sort((a, b) => a.name.localeCompare(b.name)); //ALPHANUMERIC
// fruits.sort((a, b) => b.name.localeCompare(a.name)); //REVERSE NUMERIC
// fruits.sort((a, b) => a.calories - b.calories); // NUMERIC
// fruits.sort((a, b) => a.calories - b.calories); //REVERSE NUMERIC

// const lowCalFruits = fruits.filter(fruits => fruits.calories < 100)
// const highCalFruits = fruits.filter(fruits => fruits.calories >= 100)

const listItems = fruits.map(fruit => <li key={fruit.id}>{fruit.name}: &nbsp;
                                            <b>{fruit.calories}</b></li>);

return(<ol >{listItems}</ol>);

}
List.propTypes = {
    category: "category",
    items: 
}

//////////////////////////////////////////////////////////////////////////////////////////////
import PropTypes from 'prop-types';



function List(props){
        const category = props.category;
        const itemList = props.items;

        const listItems = itemList.map(item => <li key={item.id}>
                                                {item.name}: &nbsp; 
                                                <b>{item.calories}</b></li>);

return(<>
        <h3 className = "category">{category}</h3>
        <ol className="listItems">{listItems}</ol>
       </>);
}
List.propTypes = {
        category: PropTypes.string,
        items: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number,
                                                    name: PropTypes.string,
                                                    calories: PropTypes.number})),

}

List.defaultProps = {
       category: "Category",
       items: [],
}
export default List;

const fruits = [{id: 1, name: "Apple", calories: 91},
                {id: 2, name: "Orange", calories: 191},
                {id: 3, name: "Pawpaw", calories: 67},
                {id: 4, name: "Banana", calories: 101},
                {id: 5, name: "Guava", calories: 99}
];


const vegetables = [{id: 6, name: "Onion", calories: 33},
                    {id: 7, name: "Carrot", calories: 47},
                    {id: 8, name: "Cabbage", calories: 111},
                    {id: 9, name: "Letuce", calories: 59},
                    {id: 10, name: "Cuccumber", calories: 165}
];

return(<>
        {fruits.length > 0 && <List list={fruits} category="Fruits"/>}
        {vegetables.length > 0 && <List list={vegetables} category="Vegetables"/>}
      </>
);
//////////////////////////////////////////////////////////////////////////////////////////////


function Button(){

    let count = 0;
    const handleClick = (name) => {
        if(count < 3){
            count++;
            console.log(`${name} you have clicked me ${count} time/s`);
        }
        else{
            console.log(`${name} stop clicking me!`);
        }
    };





    return( <button onClick={() => handleClick("John")}>Click me 😀</button>   );   
}
export default Button;

//////////////////////////////////////////////////////////////////////////////////////////////

CLASS AND FUNCTION COMPONENT




import React, {useState} from 'react';

function MyComponent(){

const [name, setName] = useState("Guest");
const [age, setAge] = useState(0);
const [isEmployed, setIsEmployed] = useState();

function updateName(){
    setName("John");
}

const incrementAge = () => {
    setAge(age + 1);
}

const toggleEmployedStatus = () => {
    setIsEmployed(!isEmployed);
}

return( <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>


            <p>Age: {age}</p>
            <button onClick={incrementAge}>Increment Age</button>

            <p>Employed: {isEmployed ? "Yes" : "No"}</p>
            <button onClick={toggleEmployedStatus}>Toggle Status</button>
        </div>);
}
export default MyComponent;


import React, { useState } from "react";

export default function StudentManager() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  // Add new student
  function addStudent() {
    if (name.trim() === "") {
      alert("Please enter a student name!");
      return;
    }
    setStudents([...students, name]);
    setName("");
  }
  // Remove a student by index
  function removeStudent(index) {
    const updatedList = students.filter((_, i) => i !== index);
    setStudents(updatedList);
  }

  // Clear all students
  function clearAll() {
    setStudents([]);
  }

  return (
    <div style={styles.container}>
      <h2>👩‍🎓 Student Manager</h2>

      <div style={styles.form}>
        <input
          type="text"
          value={name}
          placeholder="Enter student name"
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <button onClick={addStudent} style={styles.addBtn}>
          Add Student
        </button>
      </div>

      {students.length === 0 ? (
        <p>No students yet. Add one!</p>
      ) : (
        <ul style={styles.list}>
          {students.map((student, index) => (
            <li key={index} style={styles.item}>
              {index + 1}. {student}
              <button
                onClick={() => removeStudent(index)}
                style={styles.removeBtn}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {students.length > 0 && (
        <>
          <p>Total Students: {students.length}</p>
          <button onClick={clearAll} style={styles.clearBtn}>
            Clear All
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "200px",
    marginRight: "8px",
  },
  addBtn: {
    padding: "8px 12px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    margin: "8px 0",
  },
  removeBtn: {
    marginLeft: "10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "4px 8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  clearBtn: {
    backgroundColor: "#555",
    color: "white",
    padding: "6px 10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};


///////////////////////////////////////////////////////////////////////

import React, { useState } from "react";

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");

  // ✅ Add new expense
  function addExpense() {
    if (title.trim() === "" || amount.trim() === "") {
      alert("Please fill in both title and amount!");
      return;
    }

    if (isNaN(amount) || Number(amount) <= 0) {
      alert("Please enter a valid positive amount!");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  // 🗑️ Remove expense by id
  function removeExpense(id) {
    const updatedList = expenses.filter((expense) => expense.id !== id);
    setExpenses(updatedList);
  }

  // 🔍 Filter expenses by category
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  // 💰 Calculate total amount
  const total = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // ❌ Clear all
  function clearAll() {
    setExpenses([]);
  }

  return (
    <div style={styles.container}>
      <h2>💰 Expense Tracker</h2>

      {/* Add expense form */}
      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter title (e.g. Lunch)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Amount (e.g. 25)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option>Food</option>
          <option>Transport</option>
          <option>Entertainment</option>
          <option>Others</option>
        </select>
        <button onClick={addExpense} style={styles.addBtn}>
          Add Expense
        </button>
      </div>

      {/* Filter */}
      <div style={styles.filterBox}>
        <label>Filter by Category: </label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option>All</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Entertainment</option>
          <option>Others</option>
        </select>
      </div>

      {/* Expense list */}
      {filteredExpenses.length === 0 ? (
        <p>No expenses yet. Add one!</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Amount (GHS)</th>
              <th>Category</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((expense, index) => (
              <tr key={expense.id}>
                <td>{index + 1}</td>
                <td>{expense.title}</td>
                <td>{expense.amount.toFixed(2)}</td>
                <td>{expense.category}</td>
                <td>{expense.date}</td>
                <td>
                  <button
                    onClick={() => removeExpense(expense.id)}
                    style={styles.removeBtn}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Total + Clear */}
      {filteredExpenses.length > 0 && (
        <>
          <h3>Total: GHS {total.toFixed(2)}</h3>
          <button onClick={clearAll} style={styles.clearBtn}>
            Clear All
          </button>
        </>
      )}
    </div>
  );
}

// 🎨 Inline styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    marginRight: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  select: {
    padding: "8px",
    marginRight: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "8px 12px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  filterBox: {
    marginBottom: "20px",
  },
  table: {
    width: "80%",
    margin: "0 auto",
    borderCollapse: "collapse",
  },
  removeBtn: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  clearBtn: {
    marginTop: "15px",
    backgroundColor: "#555",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

//////////////////////////////////////////////////////////////////////////////////////
import React, { useState } from "react";

export default function TodoTracker() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("All");

  function handleAddTodo() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function removeTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  const filteredTodos =
    filter === "All"
      ? todos
      : filter === "Completed"
      ? todos.filter((t) => t.completed)
      : todos.filter((t) => !t.completed);

  const total = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  function clearAll() {
    setTodos([]);
  }

  return (
    <div className="todo-container">
      <h2>📝 My Todo Tracker</h2>

      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="add-btn" onClick={handleAddTodo}>
          Add
        </button>
      </div>

      <div className="filter-section">
        <b>Filter: </b>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p>No tasks yet. Add one!</p>
        ) : (
          <table className="todo-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Task</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTodos.map((todo, index) => (
                <tr key={todo.id}>
                  <td>{index + 1}</td>
                  <td
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "gray" : "black",
                    }}
                  >
                    {todo.text}
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(todo.id)}
                    />
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => removeTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {todos.length > 0 && (
        <div className="summary">
          <p>
            Total: {total} | Completed: {completedCount}
          </p>
          <button className="clear-btn" onClick={clearAll}>
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}
