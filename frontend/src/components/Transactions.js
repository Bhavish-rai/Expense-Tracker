import AddTransaction from "./AddTransaction";
import TransactionTable from "./TransactionTable";

export default function Transactions() {
  return (
    <div>
      <h1 className="page-title">
        Transactions
      </h1>

      <AddTransaction />

      <TransactionTable />
    </div>
  );
}