import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchIncidents } from '../features/incidents/incidentSlice';
import { fetchTasks } from '../features/tasks/taskSlice';
import { Activity, ShieldAlert, CheckCircle } from 'lucide-react';

const AdminCenter = () => {
  const dispatch = useDispatch();
  const { incidents } = useSelector((state) => state.incidents);
  const { tasks } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchIncidents());
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Command Center</h1>
        <div className="flex gap-2">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">Server: Online</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <StatCard title="Total Incidents" count={incidents.length} icon={<ShieldAlert className="text-red-500"/>} />
        <StatCard title="Active Tasks" count={tasks.filter(t => t.status !== 'done').length} icon={<Activity className="text-orange-500"/>} />
        <StatCard title="Resolved" count={incidents.filter(i => i.status === 'resolved').length} icon={<CheckCircle className="text-green-500"/>} />
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-900">
            <tr>
              <th className="p-4 font-bold">Incident</th>
              <th className="p-4 font-bold">Urgency</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold">Reported By</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map(inc => (
              <tr key={inc._id} className="border-t border-slate-100 dark:border-slate-700">
                <td className="p-4">{inc.title}</td>
                <td className="p-4 uppercase text-xs font-bold">{inc.urgency}</td>
                <td className="p-4">{inc.status}</td>
                <td className="p-4 text-slate-500">{inc.reportedBy?.name || 'Unknown'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ title, count, icon }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-between">
    <div>
      <p className="text-slate-500 text-sm">{title}</p>
      <p className="text-3xl font-bold">{count}</p>
    </div>
    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">{icon}</div>
  </div>
);

export default AdminCenter;