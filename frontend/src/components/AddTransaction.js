import { useState } from "react";
import axios from "axios";

export default function AddTransaction({
  onlyIncome = false
}) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: onlyIncome
      ? "Salary"
      : "Food",
    type: onlyIncome
      ? "income"
      : "expense"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalAmount =
      form.type === "expense"
        ? -Math.abs(
            Number(form.amount)
          )
        : Math.abs(
            Number(form.amount)
          );

    await axios.post(
      "http://localhost:5000/api/transactions",
      {
        title: form.title,
        amount: finalAmount,

        // salary category auto set
        category: onlyIncome
          ? "Salary"
          : form.category
      }
    );

    window.location.reload();
  };

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder={
          onlyIncome
            ? "Salary Title"
            : "Title"
        }
        value={form.title}
        onChange={(e) =>
          setForm({
            ...form,
            title: e.target.value
          })
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) =>
          setForm({
            ...form,
            amount: e.target.value
          })
        }
      />

      {!onlyIncome && (
        <>
          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category:
                  e.target.value
              })
            }
          >
            <option>
              Food
            </option>
            <option>
              Bills
            </option>
            <option>
              Shopping
            </option>
            <option>
              Travel
            </option>
            <option>
              Others
            </option>
          </select>

          <select
            value={form.type}
            onChange={(e) =>
              setForm({
                ...form,
                type:
                  e.target.value
              })
            }
          >
            <option value="expense">
              Expense
            </option>

            <option value="income">
              Income
            </option>
          </select>
        </>
      )}

      <button type="submit">
        {onlyIncome
          ? "Add Salary"
          : "Add Transaction"}
      </button>
    </form>
  );
}