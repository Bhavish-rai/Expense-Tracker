import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

import axios from "axios";
import {
  useEffect,
  useState
} from "react";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function ExpenseDonutChart() {
  const [data, setData] =
    useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/transactions"
      )
      .then((res) =>
        setData(res.data)
      );
  }, []);

  const expenses =
    data.filter(
      (t) => t.amount < 0
    );

  const categories = {};

  expenses.forEach((item) => {
    categories[
      item.category
    ] =
      (categories[
        item.category
      ] || 0) +
      Math.abs(
        item.amount
      );
  });

  const chartData = {
    labels:
      Object.keys(
        categories
      ),
    datasets: [
      {
        data:
          Object.values(
            categories
          ),
        backgroundColor: [
          "#ff8a00",
          "#6c63ff",
          "#16c784",
          "#ea3943",
          "#3b82f6"
        ]
      }
    ]
  };

  return (
    <Doughnut
      data={chartData}
    />
  );
}