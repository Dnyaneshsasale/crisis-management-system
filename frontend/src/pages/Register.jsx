import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../features/auth/authSlice';
import { toast } from 'react-hot-toast';
import Spinner from '../components/ui/Spinner';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'citizen',
    phone: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, token, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) navigate('/dashboard');
    if (error) toast.error(error);
  }, [token, error, navigate]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // .unwrap() allows us to catch errors or proceed on success properly with Thunks
    await dispatch(registerUser(formData)).unwrap();
    toast.success('Registration successful!');
    navigate('/dashboard'); // This is the redirection command
  } catch (err) {
    // This catches the '400' errors you see in the backend
    toast.error(err || 'User already exists or registration failed');
  }
};

  return (
    <div className="max-w-md mx-auto mt-8 p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
      <h2 className="text-3xl font-bold mb-6 text-center">Join CrisisMap</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            required
            className="w-full p-3 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input
            type="email"
            required
            className="w-full p-3 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="text"
            className="w-full p-3 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Role</label>
          <select
            className="w-full p-3 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="citizen">Citizen (Reporter)</option>
            <option value="volunteer">Volunteer (Responder)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            required
            className="w-full p-3 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>
        <button
          disabled={isLoading}
          className="w-full bg-emergency-critical text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors flex justify-center items-center"
        >
          {isLoading ? <Spinner /> : 'Create Account'}
        </button>
      </form>
      <p className="mt-6 text-center text-slate-500">
        Already have an account? <Link to="/login" className="text-emergency-critical font-medium">Login</Link>
      </p>
    </div>
  );
};

export default Register;