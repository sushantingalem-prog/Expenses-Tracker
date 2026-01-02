import Expensedate from "./Expensedate";
import "./Expenseitem.css";
import Card from "../UI/Card";
import { useState } from "react";

const Expenseitem = (props) => {
  const title = useState(props.title);
  
  return (
    <Card className="expense-item">
      <Expensedate date={new Date(props.date)} />
      <div className="expense-item__description">
        <h2>{title}</h2>
      </div>
      <div className="expense-item__price">${props.amount}</div>
      {/* <input type="text" value={newTitle} onChange={changeHandler}></input>
      <button onClick={changeTitle}>ChangeTitle</button> */}
    </Card>
  );
};
export default Expenseitem;
