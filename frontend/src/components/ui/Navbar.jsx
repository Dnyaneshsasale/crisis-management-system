import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Shield, Map, LayoutDashboard, LogOut, User } from 'lucide-react';
import { logout } from '../../features/auth/authSlice';

const Navbar = () => {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-emergency-critical">
          <Shield size={28} />
          <span>CrisisMap</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/map" className="flex items-center gap-1 hover:text-emergency-critical transition-colors">
            <Map size={18} />
            <span>Map</span>
          </Link>

          {token ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-1 hover:text-emergency-critical transition-colors">
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </Link>
              
              {user?.role === 'admin' && (
                <Link to="/admin" className="font-medium text-orange-500 hover:text-orange-600">
                  Admin
                </Link>
              )}

              <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-2" />

              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium leading-none">{user?.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium hover:text-emergency-critical">Login</Link>
              <Link to="/register" className="bg-emergency-critical text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Join Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;