import BalanceCards from "./BalanceCards";
import AddTransaction from "./AddTransaction";
import TransactionList from "./TransactionList";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <BalanceCards />
      <AddTransaction />
      <TransactionList />
    </div>
  );
}