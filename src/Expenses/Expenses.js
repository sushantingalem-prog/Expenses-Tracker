import "./Expenses.css";
import Card from "../UI/Card";
import Expenseitem from "./Expenseitem";

const Expenses = (props) => {
  return (
    <Card className="expenses">
      {props.item.map((expense) => (
        <Expenseitem
          key={expense.id}
          title={expense.title}
          date={expense.date}
          amount={expense.amount}
        />
      ))}
      {/* <Expenseitem 
      date={props.item[0].date}
       title={props.item[0].title}
       amount={props.item[0].amount}>

       </Expenseitem>
        <Expenseitem 
      date={props.item[1].date}
       title={props.item[1].title}
       amount={props.item[1].amount}>

       </Expenseitem> 
        <Expenseitem 
      date={props.item[2].date}
       title={props.item[2].title}
       amount={props.item[2].amount}>

       </Expenseitem> 
        <Expenseitem 
      date={props.item[3].date}
       title={props.item[3].title}
       amount={props.item[3].amount}>

       </Expenseitem> */}
    </Card>
  );
};
export default Expenses;
