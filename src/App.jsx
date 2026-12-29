import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppLayout from './components/AppLayout';
import AuthPage from './pages/AuthPage';
import PasswordPage from './pages/PasswordPage';
import TodosPage from './pages/TodosPage';

function Guard({ authed }) {
  const { user } = useAuth();
  if (Boolean(user) !== authed) return <Navigate to={user ? '/' : '/login'} replace />;
  return <Outlet />;
}
export default function App() {
  return (
    <Routes>
      <Route element={<Guard authed={false} />}>
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route path="/register" element={<AuthPage key="register" isRegister />} />
      </Route>
      <Route element={<Guard authed />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<TodosPage />} />
          <Route path="/password" element={<PasswordPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
