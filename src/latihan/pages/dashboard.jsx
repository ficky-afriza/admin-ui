import React from "react";
import MainLayout from "../../components/Layouts/MainLayout";
import CardBalance from "../../components/Fragments/CardBalance";
import CardGoal from "../../components/Fragments/CardGoal";
import CardUpcomingBill from "../../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../../components/Fragments/CardRecentTransaction";
import CardStatistics from "../../components/Fragments/CardStatistics";
import CardExpenseBreakdown from "../../components/Fragments/CardExpenseBreakdown";
import { transactions, bills, expensesBreakdowns, balances, goals, expensesStatistics } from "./data";

function dashboard() {
  return (
    <React.Fragment>
      	<MainLayout>
        <div className="grid min-w-0 gap-8 px-6 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <CardBalance data={balances} />
          </div>
          <div className="sm:col-span-4">
            <CardGoal data={goals} />
          </div>
          <div className="sm:col-span-4">
            <CardUpcomingBill data={bills} />
          </div>
          <div className="sm:col-span-4 sm:row-span-2">
            <CardRecentTransaction data={transactions} />
          </div>
          <div className="sm:col-span-8">
            <CardStatistics data={expensesStatistics} />
          </div>
          <div className="sm:col-span-8">
            <CardExpenseBreakdown data={expensesBreakdowns} />
          </div>
        </div>
      </MainLayout>
    </React.Fragment>
    );
}

export default dashboard;