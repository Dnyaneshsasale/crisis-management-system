import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchIncidents } from '../features/incidents/incidentSlice';
import { ShieldAlert, CheckCircle, Clock, MapPin, AlertCircle } from 'lucide-react';
import IncidentCard from '../components/incidents/IncidentCard';
import Spinner from '../components/ui/Spinner';
import API from '../api/axios';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { incidents, isLoading } = useSelector((state) => state.incidents);

  useEffect(() => {
    dispatch(fetchIncidents());
  }, [dispatch]);

  const handleUpdateLocation = () => {
    if (!navigator.geolocation) {
      return toast.error("Geolocation is not supported by your browser");
    }

    const toastId = toast.loading("Accessing GPS...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          await API.put('/auth/profile', {
            location: { type: 'Point', coordinates: [longitude, latitude] }
          });
          toast.success("Location updated successfully!", { id: toastId });
        } catch (err) {
          toast.error("Failed to update location on server", { id: toastId });
        }
      },
      () => {
        toast.error("Location permission denied", { id: toastId });
      }
    );
  };

  const stats = [
    { 
        label: 'Active Incidents', 
        value: incidents?.filter(i => i.status !== 'resolved').length || 0, 
        icon: <ShieldAlert className="text-red-500" />, 
        bg: 'bg-red-50' 
    },
    { 
        label: 'Resolved Cases', 
        value: incidents?.filter(i => i.status === 'resolved').length || 0, 
        icon: <CheckCircle className="text-green-500" />, 
        bg: 'bg-green-50' 
    },
    { 
        label: 'Pending Help', 
        value: incidents?.filter(i => i.status === 'open').length || 0, 
        icon: <Clock className="text-yellow-500" />, 
        bg: 'bg-yellow-50' 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, {user?.name}
          </h1>
          <p className="text-slate-500 font-medium capitalize">{user?.role} Dashboard</p>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-6 rounded-2xl border border-slate-100 dark:border-none flex items-center justify-between shadow-sm`}>
            <div>
              <p className="text-sm font-semibold text-slate-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
            <div className="p-3 bg-white rounded-xl shadow-sm">{stat.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MapPin size={20} className="text-emergency-critical" /> Recent Incidents Near You
          </h2>
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
              <Spinner size={40} />
              <p className="mt-4 text-slate-500">Syncing with crisis server...</p>
            </div>
          ) : incidents?.length > 0 ? (
            <div className="grid gap-4">
              {incidents.slice(0, 5).map(incident => (
                <IncidentCard key={incident._id} incident={incident} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
              <AlertCircle size={48} className="text-slate-300 mb-4" />
              <p className="text-slate-500 font-medium">No incidents reported yet.</p>
              <p className="text-sm text-slate-400">Markers will appear here in real-time.</p>
            </div>
          )}
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 h-fit shadow-sm">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="space-y-3">
                    <button 
                        onClick={() => navigate('/map')}
                        className="w-full bg-emergency-critical text-white p-4 rounded-xl font-bold hover:bg-red-700 transition-all shadow-md shadow-red-100 active:scale-95"
                    >
                        Report New Incident
                    </button>
                    <button 
                        onClick={handleUpdateLocation}
                        className="w-full bg-slate-100 dark:bg-slate-700 p-4 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-all active:scale-95"
                    >
                        Update My Location
                    </button>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-xl">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                    <ShieldAlert size={18} className="text-orange-400" />
                    Safety Tip
                </h3>
                <p className="text-sm text-slate-300">
                    Always prioritize your personal safety before attempting to assist others in a critical zone.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;