import { useEffect, useState } from "react";
import axios from "axios";

export default function TransactionList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/transactions")
      .then(res => setData(res.data));
  }, []);

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/transactions/${id}`);
    window.location.reload();
  };

  return (
    <div>
      <h2>Transactions</h2>
      {data.map(item => (
        <div key={item._id} className="list">
          <span>{item.title} - ₹{item.amount}</span>
          <button onClick={() => deleteItem(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}