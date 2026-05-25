import { useEffect, useState } from "react";
import axios from "axios";

export default function TransactionTable() {
  const [data, setData] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/transactions"
      )
      .then((res) =>
        setData(res.data)
      );
  }, []);

  const deleteItem = async (
    id
  ) => {
    await axios.delete(
      `http://localhost:5000/api/transactions/${id}`
    );

    setData(
      data.filter(
        (item) =>
          item._id !== id
      )
    );
  };

  const filtered =
    data.filter((item) => {
      const categoryMatch =
        filter === "All" ||
        item.category ===
          filter;

      const searchMatch =
        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      return (
        categoryMatch &&
        searchMatch
      );
    });

  return (
    <div className="table-card">
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          marginBottom: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius:
              "12px",
            border:
              "1px solid #ddd"
          }}
        />
      </div>

      <div className="filters">
        {[
  "All",
  "Salary",
  "Food",
  "Bills",
  "Shopping",
  "Travel",
  "Others"
].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${
              filter === cat
                ? "active"
                : ""
            }`}
            onClick={() =>
              setFilter(cat)
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.map((item) => (
        <div
          key={item._id}
          className="transaction-row"
        >
          <div>
            <strong>
              {item.title}
            </strong>
          </div>

          <div>
            {item.category}
          </div>

          <div
            className={
              item.amount > 0
                ? "income"
                : "expense"
            }
          >
            ₹
            {Math.abs(
              item.amount
            )}
          </div>

          <button
            className="delete-btn"
            onClick={() =>
              deleteItem(
                item._id
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}