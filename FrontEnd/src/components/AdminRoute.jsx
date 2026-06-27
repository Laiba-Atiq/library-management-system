import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

// ─────────────────────────────────────────
// AdminRoute
// Blocks anyone who is NOT an Admin
// Wrap any route that requires admin role
//
// Usage in App.jsx:
// <Route path="/admin/dashboard" element={
//   <AdminRoute><AdminDashboard /></AdminRoute>
// } />
// ─────────────────────────────────────────
const AdminRoute = ({ children }) => {
  const { isLoggedIn, isAdmin, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    // Member trying to access admin — send them to their dashboard
    return <Navigate to="/member/dashboard" replace />;
  }

  return children;
};

export default AdminRoute;
