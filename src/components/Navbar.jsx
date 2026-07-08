const Navbar = ({ title, subtitle }) => {
  const admin = JSON.parse(localStorage.getItem("admin") || "null");

  return (
    <header className="flex items-center justify-between px-8 py-5 bg-void border-b border-line">
      <div>
        <h2 className="text-xl font-bold text-bone">{title}</h2>
        {subtitle && (
          <p className="text-sm text-ash mt-0.5 normal-case font-body">
            {subtitle}
          </p>
        )}
      </div>
      {admin && (
        <div className="flex items-center gap-2 text-sm text-ash">
          <div className="w-8 h-8 bg-signal-900 border border-signal-700 text-signal-400 flex items-center justify-center font-semibold">
            {admin.name?.[0]?.toUpperCase() || "A"}
          </div>
          <span>{admin.name}</span>
        </div>
      )}
    </header>
  );
};

export default Navbar;
