import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Search from './pages/Search';
import Login from './pages/Login';
import Register from './pages/Register';
import ProviderRegister from './pages/ProviderRegister';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import ClientDashboard from './pages/ClientDashboard';
import ProviderDashboard from './pages/ProviderDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/provider/register" element={<ProviderRegister />} />
        </Route>

        {/* Protected Customer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<ClientDashboard />} />
          </Route>
        </Route>

        {/* Protected Provider Routes */}
        <Route element={<ProtectedRoute allowedRoles={['service_provider']} />}>
          <Route path="/provider" element={<DashboardLayout />}>
            <Route path="dashboard" element={<ProviderDashboard />} />
            <Route path="bookings" element={<div className="text-slate-400">Bookings List</div>} />
            <Route path="profile" element={<div className="text-slate-400">Profile Settings</div>} />
          </Route>
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<div className="p-20 text-center text-red-400">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
