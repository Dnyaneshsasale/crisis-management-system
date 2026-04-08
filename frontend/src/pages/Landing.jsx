import { Link } from 'react-router-dom';
import { ShieldAlert, Users, Radio, Zap } from 'lucide-react';

const Landing = () => {
  return (
    <div className="flex flex-col gap-16 py-10">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
          Coordinate Relief in Real-Time
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
          CrisisMap empowers communities and NGOs to respond to disasters with precision. 
          Report incidents, deploy volunteers, and save lives through geospatial coordination.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/map" className="bg-emergency-critical text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-200 dark:shadow-none">
            View Live Crisis Map
          </Link>
          <Link to="/register" className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:border-emergency-critical transition-all">
            Volunteer as Responder
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Radio className="text-red-500" size={32} />}
          title="Instant Updates"
          desc="Get real-time alerts via Socket.io when new incidents are reported in your region."
        />
        <FeatureCard 
          icon={<ShieldAlert className="text-orange-500" size={32} />}
          title="Urgency Mapping"
          desc="Visual heatmap and urgency-coded markers help prioritize the most critical situations."
        />
        <FeatureCard 
          icon={<Users className="text-green-500" size={32} />}
          title="Task Management"
          desc="Admins can assign specific tasks to volunteers directly from the incident map."
        />
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-emergency-critical transition-all">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400">{desc}</p>
  </div>
);

export default Landing;