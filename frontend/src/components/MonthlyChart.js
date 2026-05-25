import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

import { Line } from "react-chartjs-2";

import axios from "axios";
import {
  useEffect,
  useState
} from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function MonthlyChart() {
  const [transactions,
    setTransactions
  ] = useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/transactions"
      )
      .then((res) =>
        setTransactions(
          res.data
        )
      );
  }, []);

  const monthlyExpenses =
    new Array(12).fill(0);

  transactions.forEach(
    (item) => {
      // ONLY EXPENSES
      if (item.amount < 0) {
        const month =
          new Date(
            item.date
          ).getMonth();

        monthlyExpenses[
          month
        ] += Math.abs(
          item.amount
        );
      }
    }
  );

  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ],

    datasets: [
      {
        label:
          "Monthly Expenses",
        data:
          monthlyExpenses,
        borderColor:
          "#ff8a00",
        backgroundColor:
          "rgba(255,138,0,0.15)",
        fill: true,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  return (
    <Line
      data={data}
      options={options}
    />
  );
}