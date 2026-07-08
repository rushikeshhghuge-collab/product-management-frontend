const Loader = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3 text-ash">
    <div className="w-8 h-8 border-2 border-line border-t-signal-500 rounded-full animate-spin" />
    <p className="text-sm tracking-wide">{label}</p>
  </div>
);

export default Loader;
