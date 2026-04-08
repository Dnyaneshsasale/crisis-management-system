const Spinner = ({ size = 20 }) => (
  <div 
    className="animate-spin rounded-full border-2 border-slate-300 border-t-white" 
    style={{ width: size, height: size }}
  />
);

export default Spinner;