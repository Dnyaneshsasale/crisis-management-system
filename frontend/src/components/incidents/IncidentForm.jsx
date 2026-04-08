import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createIncident } from '../../features/incidents/incidentSlice';
import { toast } from 'react-hot-toast';
import { X, MapPin, Send } from 'lucide-react';
import Spinner from '../ui/Spinner';

const IncidentForm = ({ coords, onClose }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'other',
    urgency: 'medium',
    address: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const submissionData = {
      ...formData,
      location: {
        type: 'Point',
        coordinates: coords // [lng, lat]
      }
    };

    try {
      await dispatch(createIncident(submissionData)).unwrap();
      toast.success('Incident reported successfully!');
      onClose();
    } catch (err) {
      toast.error(err || 'Failed to report incident');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-emergency-critical">
            <MapPin size={24} /> Report Incident
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Incident Title</label>
              <input
                type="text" required placeholder="e.g., Flash Flood near Bridge"
                className="w-full p-3 rounded-xl border dark:bg-slate-900 dark:border-slate-700 focus:ring-2 focus:ring-red-500 outline-none"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select 
                className="w-full p-3 rounded-xl border dark:bg-slate-900 dark:border-slate-700"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                {['flood', 'earthquake', 'fire', 'medical', 'food', 'water', 'shelter', 'other'].map(t => (
                  <option key={t} value={t} className="capitalize">{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Urgency</label>
              <select 
                className="w-full p-3 rounded-xl border dark:bg-slate-900 dark:border-slate-700"
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
              >
                {['low', 'medium', 'high', 'critical'].map(u => (
                  <option key={u} value={u} className="capitalize">{u}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea 
              rows="3" placeholder="Provide details for responders..."
              className="w-full p-3 rounded-xl border dark:bg-slate-900 dark:border-slate-700 focus:ring-2 focus:ring-red-500 outline-none"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500">Selected Coordinates:</p>
            <p className="text-sm font-mono">{coords[1].toFixed(5)}, {coords[0].toFixed(5)}</p>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-emergency-critical text-white py-4 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg flex justify-center items-center gap-2"
          >
            {loading ? <Spinner /> : <><Send size={18} /> Submit Report</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default IncidentForm;