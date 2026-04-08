import { MapPin, ChevronRight, ThumbsUp, MessageSquare } from 'lucide-react';
import { getUrgencyBadgeClass } from '../../utils/markerColors';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'; // Keep this

const IncidentCard = ({ incident }) => {
  // CORRECT: Move this INSIDE the component function
  const navigate = useNavigate();

  const handleDetailsClick = () => {
    // Now it will actually navigate to our new page!
    navigate(`/incident/${incident._id}`);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 flex gap-4 hover:shadow-lg transition-all group">
      {/* Decorative Urgency Strip */}
      <div className={`w-1.5 rounded-full transition-all group-hover:w-2 ${
        incident.urgency === 'critical' ? 'bg-red-600' : 
        incident.urgency === 'high' ? 'bg-orange-500' : 
        incident.urgency === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
      }`} />
      
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${getUrgencyBadgeClass(incident.urgency)}`}>
            {incident.urgency}
          </span>
          <span className="text-[11px] font-medium text-slate-400 bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded-md">
            {new Date(incident.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1 group-hover:text-emergency-critical transition-colors">
            {incident.title}
        </h3>
        
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm mb-4">
          <MapPin size={14} className="text-slate-400" />
          <span className="truncate max-w-[250px]">{incident.address || "Geo-tagged Location"}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-700">
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-500 transition-colors">
                <ThumbsUp size={14} /> {incident.upvotes || 0}
             </button>
             <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-500 transition-colors">
                <MessageSquare size={14} /> Discuss
             </button>
          </div>
          
          <button 
            onClick={handleDetailsClick}
            className="text-emergency-critical text-sm font-bold flex items-center gap-0.5 hover:gap-1.5 transition-all"
          >
            View Details <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncidentCard;