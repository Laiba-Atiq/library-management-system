import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

// ─────────────────────────────────────────
// ProtectedRoute
// Blocks unauthenticated guests
// Wrap any route that requires login
//
// Usage in App.jsx:
// <Route path="/member/dashboard" element={
//   <ProtectedRoute><MemberDashboard /></ProtectedRoute>
// } />
// ─────────────────────────────────────────
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
