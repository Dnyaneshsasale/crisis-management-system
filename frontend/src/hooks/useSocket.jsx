import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { addRealtimeIncident } from '../features/incidents/incidentSlice';

const useSocket = () => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const socketRef = useRef();

  useEffect(() => {
    if (token) {
      socketRef.current = io('http://localhost:5000', {
        auth: { token },
      });

      socketRef.current.on('connect', () => {
        console.log('Connected to socket server');
      });

      socketRef.current.on('incident:new', (incident) => {
        dispatch(addRealtimeIncident(incident));
        toast.custom((t) => (
          <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}>
            <div className="flex-1 w-0 p-4">
              <p className="text-sm font-medium text-gray-900">New Emergency: {incident.title}</p>
              <p className="mt-1 text-sm text-gray-500">Urgency: {incident.urgency}</p>
            </div>
          </div>
        ));
      });

      return () => socketRef.current.disconnect();
    }
  }, [token, dispatch]);

  return socketRef.current;
};

export default useSocket;