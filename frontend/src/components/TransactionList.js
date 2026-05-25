import { useEffect, useState } from "react";
import axios from "axios";

export default function TransactionList({
  refreshKey,
  refresh
}) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchTransactions();
  }, [refreshKey]);

  const fetchTransactions = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/transactions"
    );
    setData(res.data);
  };

  const deleteItem = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/transactions/${id}`
    );
    refresh();
  };

  return (
    <div>
      <h2>Transactions</h2>

      {data.map((item) => (
        <div
          key={item._id}
          className="list"
        >
          <div>
            <h4>{item.title}</h4>
            <small>
              {item.category}
            </small>
          </div>

          <div
            style={{
              color:
                item.amount > 0
                  ? "#22c55e"
                  : "#ef4444"
            }}
          >
            ₹{Math.abs(item.amount)}
          </div>

          <button
            onClick={() =>
              deleteItem(item._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}