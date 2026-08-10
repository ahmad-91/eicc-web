/**
 * ProtectedRoute.jsx
 * المسار المقترح: src/components/ProtectedRoute.jsx
 *
 * الاستخدام في App.jsx:
 *   import ProtectedRoute from './components/ProtectedRoute';
 *   import ZHAAdmin      from './pages/ZHAAdmin';
 *
 *   function App() {
 *     return (
 *       <ProtectedRoute>
 *         <ZHAAdmin />
 *       </ProtectedRoute>
 *     );
 *   }
 */

import { useSelector, useDispatch } from "react-redux";
import { selectIsAuthenticated, clearAuth } from "../../store/authSlice"; // ← عدّل المسار
import AdminLogin from "../../pages/AdminLogin"; // ← عدّل المسار
import { BASE } from "../../api/siteApi"; // ← عدّل المسار

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // ── دالة تسجيل الخروج — مررها لـ ZHAAdmin إذا بدك زر خروج ──────────────
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("zha_admin_token");
      await fetch(`${BASE}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch {
      /* تجاهل الأخطاء — نمسح المحلي على أي حال */
    }
    dispatch(clearAuth());
  };

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  // مرر onLogout لـ ZHAAdmin إذا أضفت زر خروج فيها
  return children;
}
