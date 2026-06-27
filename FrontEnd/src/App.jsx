import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';

import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import Home from './pages/public/Home';
import BookDetail from './pages/public/BookDetail';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

import MemberLayout from './pages/member/MemberLayout';
import MemberDashboard from './pages/member/MemberDashboard';
import Profile from './pages/member/Profile';
import BorrowedBooks from './pages/member/BorrowedBooks';
import BorrowingHistory from './pages/member/BorrowingHistory';
import Reservations from './pages/member/Reservations';
import MyReviews from './pages/member/MyReviews';
import MyFines from './pages/member/MyFines';

import AdminLayout from './pages/admin/AdminLayout';
import AdminMyActivity from './pages/admin/AdminMyActivity';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBooks from './pages/admin/ManageBooks';
import ManageCategories from './pages/admin/ManageCategories';
import ManagePolicies from './pages/admin/ManagePolicies';
import ManageUsers from './pages/admin/ManageUsers';
import OverdueUsers from './pages/admin/OverdueUsers';
import AdminReservations from './pages/admin/AdminReservations';
import AdminFines from './pages/admin/AdminFines';
import AdminMonitoring from './pages/admin/AdminMonitoring';

const SmartRedirect = () => {
  const { isLoggedIn, isAdmin } = useAuth();

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (isAdmin) return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/member/dashboard" replace />;
};

const AppRoutes = () => {
  return (
    <>
      <ThemeToggle />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<SmartRedirect />} />

        <Route
          path="/member"
          element={
            <ProtectedRoute>
              <MemberLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<MemberDashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="borrowed" element={<BorrowedBooks />} />
          <Route path="history" element={<BorrowingHistory />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="reviews" element={<MyReviews />} />
          <Route path="fines" element={<MyFines />} />
        </Route>

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="my-activity" element={<AdminMyActivity />} />
          <Route path="profile" element={<Profile />} />
          <Route path="books" element={<ManageBooks />} />
          <Route path="categories" element={<ManageCategories />} />
          <Route path="policies" element={<ManagePolicies />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="overdue" element={<OverdueUsers />} />
          <Route path="reservations" element={<AdminReservations />} />
          <Route path="fines" element={<AdminFines />} />
          <Route path="monitoring" element={<AdminMonitoring />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
