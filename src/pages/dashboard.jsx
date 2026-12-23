import { useCallback, useContext, useEffect, useState } from "react";
import MainLayout from "../components/Layouts/MainLayout";
import CardBalance from "../components/Fragments/CardBalance";
import CardGoal from "../components/Fragments/CardGoal";
import CardUpcomingBill from "../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../components/Fragments/CardRecentTransaction";
import CardStatistics from "../components/Fragments/CardStatistics";
import CardExpenseBreakdown from "../components/Fragments/CardExpenseBreakdown";
import {
  transactions,
  bills,
  expensesBreakdowns,
  balances,
  goals,
  expensesStatistics,
} from "../latihan/pages/data";
import { goalService } from "../services/dataService";
import { AuthContext } from "../context/authContext";
import AppSnackbar from "../components/Elements/AppSnackbar";

function Dashboard() {
  const [goal, setGoal] = useState(null);
  const [goalLoading, setGoalLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });
  const [logoutAfterAlert, setLogoutAfterAlert] = useState(false);
  const { logout } = useContext(AuthContext);

  const fetchGoals = useCallback(async () => {
    try {
      const data = await goalService();
      setGoal({
        targetAmount: data.target_amount ?? data.targetAmount,
        presentAmount: data.present_amount ?? data.presentAmount,
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message:
          error.msg || error.message || "Gagal mengambil data goals",
        severity: "error",
      });
      setGoal(goals);
      setLogoutAfterAlert(error.status === 401);
    } finally {
      setGoalLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  const handleCloseSnackbar = () => {
    setSnackbar((current) => ({ ...current, open: false }));
    if (logoutAfterAlert) {
      logout();
    }
  };

  return (
    <MainLayout>
      <div className="grid min-w-0 gap-8 px-6 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <CardBalance data={balances} />
        </div>
        <div className="sm:col-span-4">
          <CardGoal data={goalLoading ? {} : goal ?? goals} />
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
      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </MainLayout>
  );
}

export default Dashboard;