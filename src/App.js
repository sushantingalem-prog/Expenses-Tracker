// import Expenseitem from "./Expenses/Expenseitem";
import "./App.css";
import Expenses from "./Expenses/Expenses";
import NewExpense from "./NewExpense/NewExpense";
import {  useEffect, useState } from "react";

function App() {
  let dexpenses = [];
  const [expenses, setExpenses] = useState(dexpenses);
  const fetchData=()=>{
    fetch("http://localhost:5000/expenses").then((response) => {
      return response.json()
    }).then((data) => {
      // console.log(data);
      setExpenses(data)
    }).catch((error)=>{
    console.log(error);
    })
  }
    useEffect(() => { 
      fetchData();
    }, []);  
  const addExpense = (addNewExpense) => {
    // const newExpense = [addNewExpense, ...expenses];
    // const newExpense = {
    //   ...addNewExpense
    // }
    
    // setExpenses(newExpense);
    // console.log(newExpense);

    fetch("http://localhost:5000/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addNewExpense),
    })
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log("Success:", data);
        fetchData();
      })
      .catch((error) => {
        console.error("Error:", error);
      });

  };
  

  return (
    <div>
      <NewExpense onAddNewExpense={addExpense}></NewExpense>
      <Expenses item={expenses}></Expenses>
    </div>
  );
}

export default App;
