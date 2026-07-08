import { useEffect, useState } from "react";
import {
  FiBox,
  FiCheckCircle,
  FiXCircle,
  FiGrid,
  FiPackage,
} from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";
import Loader from "../components/Loader.jsx";
import { getDashboardStatsApi } from "../services/api.js";
import toast from "react-hot-toast";

const statCards = [
  { key: "totalProducts", label: "Total Products", icon: FiBox },
  { key: "activeProducts", label: "Active Products", icon: FiCheckCircle },
  { key: "inactiveProducts", label: "Inactive Products", icon: FiXCircle },
  { key: "totalCategories", label: "Total Categories", icon: FiGrid },
  { key: "totalStock", label: "Total Stock", icon: FiPackage },
];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getDashboardStatsApi();
        setStats(data.data);
      } catch (err) {
        toast.error("Failed to load dashboard stats");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <Navbar title="Dashboard" subtitle="Overview of your product catalog" />
      <div className="p-8">
        {loading ? (
          <Loader label="Loading stats..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {statCards.map(({ key, label, icon: Icon }) => (
              <div key={key} className="card accent-bar p-5">
                <Icon className="text-signal-500 mb-3" size={20} />
                <p className="text-3xl font-bold text-bone data-figure">
                  {String(stats?.[key] ?? 0).padStart(2, "0")}
                </p>
                <p className="text-xs text-ash mt-1 uppercase tracking-widest">
                  {label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
