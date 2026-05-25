import { useEffect, useState } from "react";
import axios from "axios";

export default function BalanceCards() {
  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/transactions"
      )
      .then((res) =>
        setTransactions(res.data)
      );
  }, []);

  const amounts = transactions.map(
    (t) => t.amount
  );

  const balance = amounts.reduce(
    (acc, item) => acc + item,
    0
  );

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div className="cards">
      <div className="card">
        <h3>Total Balance</h3>
        <h2>₹{balance}</h2>
      </div>

      <div className="card">
        <h3>Income</h3>
        <h2
          style={{ color: "#16c784" }}
        >
          ₹{income}
        </h2>
      </div>

      <div className="card">
        <h3>Expense</h3>
        <h2
          style={{ color: "#ea3943" }}
        >
          ₹{Math.abs(expense)}
        </h2>
      </div>
    </div>
  );
}