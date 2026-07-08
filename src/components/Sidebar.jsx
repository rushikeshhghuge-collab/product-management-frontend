import { NavLink } from "react-router-dom";
import { FiGrid, FiBox, FiPlusCircle, FiLogOut } from "react-icons/fi";

const links = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/products", label: "Products", icon: FiBox },
  { to: "/products/add", label: "Add Product", icon: FiPlusCircle },
];

const Sidebar = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    window.location.href = "/login";
  };

  return (
    <aside className="w-64 bg-surface border-r border-line text-bone flex flex-col shrink-0 h-screen sticky top-0">
      <div className="px-6 py-5 border-b border-line">
        <h1 className="font-display font-bold text-lg tracking-widest text-bone">
          SHELF<span className="text-signal-500">SENSE</span>
        </h1>
        <p className="text-[11px] text-ash mt-1 tracking-widest uppercase">
          Product Control
        </p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 text-sm font-medium tracking-wide transition-colors border-l-[3px] ${
                isActive
                  ? "border-signal-500 bg-signal-900/30 text-white"
                  : "border-transparent text-ash hover:text-bone hover:bg-raised"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-line">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium tracking-wide text-ash hover:text-signal-400 hover:bg-raised transition-colors"
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
