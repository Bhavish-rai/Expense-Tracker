import { useState } from "react";
import axios from "axios";

export default function AddTransaction() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/transactions", form);

    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input placeholder="Title" onChange={e => setForm({...form, title: e.target.value})} />
      <input placeholder="Amount" type="number" onChange={e => setForm({...form, amount: Number(e.target.value)})} />
      <input placeholder="Category" onChange={e => setForm({...form, category: e.target.value})} />
      <button>Add</button>
    </form>
  );
}