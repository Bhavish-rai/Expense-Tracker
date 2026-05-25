import BalanceCards from "./BalanceCards";
import ExpenseDonutChart from "./ExpenseDonutChart";
import MonthlyChart from "./MonthlyChart";

export default function Dashboard() {
  return (
    <div>
      <h1 className="page-title">
        Dashboard
      </h1>

      <BalanceCards />

      <div className="chart-grid">
        <div className="chart-card">
          <ExpenseDonutChart />
        </div>

        <div className="chart-card">
          <MonthlyChart />
        </div>
      </div>
    </div>
  );
}