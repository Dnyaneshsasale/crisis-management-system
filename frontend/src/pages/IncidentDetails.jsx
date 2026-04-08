import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  MapPin, 
  Clock, 
  ShieldAlert, 
  ArrowLeft, 
  MessageSquare, 
  ThumbsUp, 
  CheckCircle,
  AlertCircle 
} from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import API from '../api/axios';
import Spinner from '../components/ui/Spinner';
import { getUrgencyBadgeClass } from '../utils/markerColors';
import { toast } from 'react-hot-toast';
import L from 'leaflet';

// Fix for Leaflet default marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const IncidentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch Incident Data
  useEffect(() => {
    const fetchIncident = async () => {
      try {
        const response = await API.get(`/incidents/${id}`);
        // Backend returns { success: true, data: incident }
        setIncident(response.data.data);
      } catch (err) {
        console.error("Error fetching incident", err);
        toast.error("Could not load incident details");
      } finally {
        setLoading(false);
      }
    };
    fetchIncident();
  }, [id]);

  // Handler: Verify Incident (Open -> In Progress)
  const handleVerify = async () => {
    try {
      await API.put(`/incidents/${id}`, { status: 'in_progress' });
      setIncident({ ...incident, status: 'in_progress' });
      toast.success("Incident verified! Response is now active.");
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  // Handler: Resolve Incident (In Progress -> Resolved)
  const handleResolve = async () => {
    try {
      await API.put(`/incidents/${id}`, { status: 'resolved' });
      setIncident({ ...incident, status: 'resolved' });
      toast.success("Case marked as resolved", { icon: '✅' });
    } catch (err) {
      toast.error("Failed to resolve case");
    }
  };

  if (loading) return (
    <div className="flex flex-col h-96 items-center justify-center">
        <Spinner size={40} />
        <p className="mt-4 text-slate-500 animate-pulse font-medium">Loading report...</p>
    </div>
  );

  if (!incident) return (
    <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-300">
        <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Incident Not Found</h2>
        <button onClick={() => navigate('/dashboard')} className="mt-4 text-emergency-critical font-bold hover:underline">
            Return to Dashboard
        </button>
    </div>
  );

  const position = [incident.location.coordinates[1], incident.location.coordinates[0]];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Navigation Header */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-white font-semibold transition-colors mb-4 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Back to Dashboard
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Details Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
            
            {/* Urgency Badge & Timestamp */}
            <div className="flex justify-between items-start mb-6">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getUrgencyBadgeClass(incident.urgency)}`}>
                {incident.urgency}
              </span>
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                <Clock size={14} />
                {new Date(incident.createdAt).toLocaleString()}
              </div>
            </div>

            <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
                {incident.title}
            </h1>
            
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 mb-10 bg-slate-50 dark:bg-slate-900 w-fit px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-800">
              <MapPin size={20} className="text-emergency-critical" />
              <span className="font-bold text-sm">{incident.address || "Geo-tagged Location"}</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Incident Description</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg bg-slate-50/50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 italic">
                "{incident.description || "No specific details provided."}"
              </p>
            </div>

            {/* Current Status Badge */}
            <div className="mt-8 flex items-center gap-3">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm border ${
                    incident.status === 'resolved' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                    incident.status === 'in_progress' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    'bg-blue-50 text-blue-700 border-blue-100'
                }`}>
                    {incident.status === 'resolved' ? <CheckCircle size={18} /> : <div className="w-2 h-2 rounded-full bg-current animate-pulse" />}
                    Status: {incident.status.replace('_', ' ')}
                </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
             {/* Admin: Verify Button */}
             {user?.role === 'admin' && incident.status === 'open' && (
               <button 
                 onClick={handleVerify}
                 className="flex-1 min-w-[200px] bg-emerald-600 text-white p-5 rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-95"
               >
                  <CheckCircle size={22} /> Verify & Deploy
               </button>
             )}

             {/* Admin/Volunteer: Resolve Button */}
             {(user?.role === 'admin' || user?.role === 'volunteer') && incident.status === 'in_progress' && (
               <button 
                 onClick={handleResolve}
                 className="flex-1 min-w-[200px] bg-blue-600 text-white p-5 rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
               >
                  <CheckCircle size={22} /> Mark as Resolved
               </button>
             )}

             <button className="flex-1 min-w-[150px] bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-bold hover:bg-slate-50 transition-all shadow-sm">
                <ThumbsUp size={20} className="text-blue-500" /> Helpful
             </button>
             
             <button className="flex-1 min-w-[150px] bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-bold hover:bg-slate-50 transition-all shadow-sm">
                <MessageSquare size={20} className="text-emerald-500" /> Discussion
             </button>
          </div>
        </div>

        {/* Sidebar: Map & Notices */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-2 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl h-80 relative z-0">
             <MapContainer 
                center={position} 
                zoom={16} 
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', borderRadius: '1.25rem' }}
             >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={position}></Marker>
             </MapContainer>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl text-white shadow-lg border border-slate-700">
            <h4 className="font-bold text-orange-400 flex items-center gap-2 mb-3">
              <ShieldAlert size={20} /> Field Safety Notice
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Responders should establish a perimeter and confirm environmental safety before beginning relief operations. Update status if conditions deteriorate.
            </p>
          </div>

          {incident.reportedBy && (
            <div className="p-6 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Reporter Profile</p>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emergency-critical/10 text-emergency-critical flex items-center justify-center font-bold">
                        {incident.reportedBy.name?.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold text-slate-800 dark:text-white">{incident.reportedBy.name}</p>
                        <p className="text-xs text-slate-500 capitalize">{incident.reportedBy.role}</p>
                    </div>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IncidentDetails;