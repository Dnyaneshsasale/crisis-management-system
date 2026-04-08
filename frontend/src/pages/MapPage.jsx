import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useDispatch, useSelector } from 'react-redux';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchIncidents } from '../features/incidents/incidentSlice';
import { getMarkerColor, getUrgencyBadgeClass } from '../utils/markerColors';
import { MapPin, AlertCircle } from 'lucide-react';
import IncidentForm from '../components/incidents/IncidentForm';

// Fix for default Leaflet icons in React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const MapPage = () => {
  const dispatch = useDispatch();
  const { incidents } = useSelector((state) => state.incidents);
  const [showModal, setShowModal] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState(null);

  useEffect(() => {
    dispatch(fetchIncidents());
  }, [dispatch]);

  // Component to handle map clicks for reporting
  function MapEvents() {
    useMapEvents({
      click(e) {
        setSelectedCoords([e.latlng.lng, e.latlng.lat]);
        setShowModal(true);
      },
    });
    return null;
  }

  const createCustomIcon = (urgency) => {
    return new L.DivIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: ${getMarkerColor(urgency)};" class="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
             </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });
  };

  return (
    <div className="relative h-[calc(100vh-120px)] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-200">
      {/* Map Header Overlay */}
      <div className="absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100 max-w-xs">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <AlertCircle className="text-emergency-critical" size={20} />
          Live Crisis Map
        </h2>
        <p className="text-xs text-slate-500 mt-1">Click anywhere on the map to report a new incident.</p>
      </div>

      <MapContainer center={[20.5937, 78.9629]} zoom={5} scrollWheelZoom={true} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapEvents />

        {incidents.map((incident) => (
          <Marker 
            key={incident._id} 
            position={[incident.location.coordinates[1], incident.location.coordinates[0]]}
            icon={createCustomIcon(incident.urgency)}
          >
            <Popup className="custom-popup">
              <div className="p-1">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${getUrgencyBadgeClass(incident.urgency)}`}>
                  {incident.urgency}
                </span>
                <h3 className="font-bold text-sm mt-2 mb-1">{incident.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-2">{incident.description}</p>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <MapPin size={10} /> {incident.type}
                </div>
                <button className="w-full mt-3 bg-slate-900 text-white text-xs py-1.5 rounded-lg hover:bg-slate-800 transition-colors">
                  View Full Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {showModal && (
        <IncidentForm 
          coords={selectedCoords} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </div>
  );
};

export default MapPage;