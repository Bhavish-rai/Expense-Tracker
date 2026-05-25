import {
  FaHome,
  FaWallet,
  FaList
} from "react-icons/fa";

export default function Sidebar({
  activePage,
  setActivePage
}) {
  return (
    <div className="sidebar">
      <div className="logo">
        BudgetFlow
      </div>

      <ul>
        <li
          className={
            activePage === "dashboard"
              ? "active"
              : ""
          }
          onClick={() =>
            setActivePage("dashboard")
          }
        >
          <FaHome />
          Dashboard
        </li>

        <li
          className={
            activePage === "transactions"
              ? "active"
              : ""
          }
          onClick={() =>
            setActivePage("transactions")
          }
        >
          <FaList />
          Transactions
        </li>

        <li
          className={
            activePage === "wallet"
              ? "active"
              : ""
          }
          onClick={() =>
            setActivePage("wallet")
          }
        >
          <FaWallet />
          Wallet
        </li>
      </ul>
    </div>
  );
}