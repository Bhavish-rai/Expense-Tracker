import AddTransaction from "./AddTransaction";
import BalanceCards from "./BalanceCards";

export default function Wallet() {
  return (
    <div>
      <h1 className="page-title">
        Wallet
      </h1>

      <BalanceCards />

      <h2>Add Salary</h2>

      <AddTransaction
        onlyIncome={true}
      />
    </div>
  );
}