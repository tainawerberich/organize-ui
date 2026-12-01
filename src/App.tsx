import { GuestRoute } from "@/components/guest-route";
import { ProtectedLayout } from "@/components/protected-layout";
import { ProtectedRoute } from "@/components/protected-route";
import { RootRedirect } from "@/components/root-redirect";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthPage } from "@/pages/auth-page";
import { DashboardPage } from "@/pages/dashboard-page";
import NewBudgetItemPage from "@/pages/new-budget-item-page";
import BudgetItemsPage from "@/pages/budget-items-page";
import TransactionsPage from "@/pages/transactions-page";
import EditBudgetItemPage from "@/pages/edit-budget-item-page";
import EditProjectPage from "@/pages/edit-project-page";
import EditTransactionPage from "@/pages/edit-transaction-page";
import ProjectDetailPage from "@/pages/project-detail-page";
import ProjectsPage from "@/pages/projects-page";
import NewProjectPage from "@/pages/new-project-page";
import NewTransactionPage from "@/pages/new-transaction-page";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />

      <Route element={<GuestRoute />}>
        <Route
          path="/login"
          element={
            <TooltipProvider>
              <AuthPage />
            </TooltipProvider>
          }
        />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/new" element={<NewProjectPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/projects/:id/edit" element={<EditProjectPage />} />
          <Route path="/budget" element={<BudgetItemsPage />} />
          <Route path="/budget/new" element={<NewBudgetItemPage />} />
          <Route path="/budget/:id/edit" element={<EditBudgetItemPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/transactions/new" element={<NewTransactionPage />} />
          <Route path="/transactions/:id/edit" element={<EditTransactionPage />} />
        </Route>
      </Route>

      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}

export default App;
