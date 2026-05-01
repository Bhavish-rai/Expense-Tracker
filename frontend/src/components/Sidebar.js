import { FaHome, FaList, FaWallet } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>BudgetFlow</h2>
      <ul>
        <li><FaHome /> Dashboard</li>
        <li><FaList /> Transactions</li>
        <li><FaWallet /> Wallet</li>
      </ul>
    </div>
  );
}