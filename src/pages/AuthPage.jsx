import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiUser, FiShield } from "react-icons/fi";
import { loginApi, registerApi } from "../services/api.js";

const AuthPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const persistSession = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem(
      "admin",
      JSON.stringify({ name: data.name, email: data.email }),
    );
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginApi(loginForm);
      persistSession(data.data);
      toast.success("Welcome back!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await registerApi(signupForm);
      persistSession(data.data);
      toast.success("Account created!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-void px-4 py-8 overflow-hidden">
      {/* Ambient background glow — signature motion element */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[420px] h-[420px] bg-signal-600/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute -bottom-32 -right-24 w-[420px] h-[420px] bg-signal-500/15 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "1.2s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,31,61,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,31,61,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Brand mark, top of viewport */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 animate-[fadeIn_0.6s_ease-out]">
        <div className="w-8 h-8 bg-signal-500 flex items-center justify-center">
          <FiShield className="text-white" size={16} />
        </div>
        <div>
          <p className="font-display font-bold text-sm tracking-[0.2em] text-bone leading-none">
            R-VAULTLINE
          </p>
          <p className="text-[10px] text-ash tracking-[0.3em] uppercase leading-none mt-0.5">
            Retail Systems
          </p>
        </div>
      </div>

      <div className="relative w-full max-w-3xl h-[520px] bg-surface border border-line shadow-2xl overflow-hidden hidden md:block z-10 animate-[fadeInUp_0.6s_ease-out]">
        {/* Sign In form */}
        <div
          className={`absolute top-0 left-0 w-1/2 h-full flex items-center transition-all duration-700 ease-in-out ${
            isSignUp
              ? "translate-x-full opacity-0 pointer-events-none"
              : "translate-x-0 opacity-100 z-20"
          }`}
        >
          <form onSubmit={handleLogin} className="w-full px-10 space-y-4">
            <p className="text-[11px] text-signal-500 font-semibold tracking-[0.3em] uppercase mb-1">
              Admin Access
            </p>
            <h1 className="font-display font-bold text-2xl text-bone tracking-widest">
              SIGN <span className="text-signal-500">IN</span>
            </h1>
            <p className="text-sm text-ash mb-2 normal-case font-body">
              Enter your credentials to reach the Vaultline product console.
            </p>

            <div className="relative">
              <FiMail className="absolute left-3 top-2.5 text-ash" />
              <input
                type="email"
                required
                placeholder="Email"
                className="input pl-9"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
              />
            </div>
            <div className="relative">
              <FiLock className="absolute left-3 top-2.5 text-ash" />
              <input
                type="password"
                required
                placeholder="Password"
                className="input pl-9"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* Sign Up form */}
        <div
          className={`absolute top-0 right-0 w-1/2 h-full flex items-center transition-all duration-700 ease-in-out ${
            isSignUp
              ? "translate-x-0 opacity-100 z-20"
              : "-translate-x-full opacity-0 pointer-events-none"
          }`}
        >
          <form onSubmit={handleSignup} className="w-full px-10 space-y-4">
            <p className="text-[11px] text-signal-500 font-semibold tracking-[0.3em] uppercase mb-1">
              New Admin
            </p>
            <h1 className="font-display font-bold text-2xl text-bone tracking-widest">
              SIGN <span className="text-signal-500">UP</span>
            </h1>
            <p className="text-sm text-ash mb-2 normal-case font-body">
              Provision a new admin account for R-Vaultline.
            </p>

            <div className="relative">
              <FiUser className="absolute left-3 top-2.5 text-ash" />
              <input
                type="text"
                required
                placeholder="Full name"
                className="input pl-9"
                value={signupForm.name}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, name: e.target.value })
                }
              />
            </div>
            <div className="relative">
              <FiMail className="absolute left-3 top-2.5 text-ash" />
              <input
                type="email"
                required
                placeholder="Email"
                className="input pl-9"
                value={signupForm.email}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, email: e.target.value })
                }
              />
            </div>
            <div className="relative">
              <FiLock className="absolute left-3 top-2.5 text-ash" />
              <input
                type="password"
                required
                placeholder="Password (min 6 characters)"
                className="input pl-9"
                value={signupForm.password}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, password: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>
        </div>

        {/* Sliding overlay */}
        <div
          className={`absolute top-0 w-1/2 h-full transition-transform duration-700 ease-in-out z-30 ${
            isSignUp ? "-translate-x-full" : "translate-x-0"
          }`}
          style={{ left: "50%" }}
        >
          <div
            className={`relative h-full w-[200%] bg-signal-900 text-white transition-transform duration-700 ease-in-out border-l border-signal-700 ${
              isSignUp ? "translate-x-1/2" : "translate-x-0"
            }`}
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(255,31,61,0.06) 0px, rgba(255,31,61,0.06) 2px, transparent 2px, transparent 14px)",
            }}
          >
            <div className="absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center text-center px-8">
              <div className="w-12 h-12 border border-white/30 flex items-center justify-center mb-5">
                <FiShield size={22} />
              </div>
              <h2 className="font-display font-bold text-2xl mb-3 tracking-widest">
                NEW HERE?
              </h2>
              <p className="text-sm text-white/70 mb-6 normal-case font-body leading-relaxed">
                Set up an admin account and get access to Vaultline's live
                inventory console — stock levels, pricing, and catalog health in
                one place.
              </p>
              <button
                onClick={() => setIsSignUp(true)}
                className="btn border border-white/50 text-white hover:bg-signal-500 hover:border-signal-500"
              >
                Sign Up
              </button>
            </div>

            <div className="absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center text-center px-8">
              <div className="w-12 h-12 border border-white/30 flex items-center justify-center mb-5">
                <FiShield size={22} />
              </div>
              <h2 className="font-display font-bold text-2xl mb-3 tracking-widest">
                WELCOME BACK
              </h2>
              <p className="text-sm text-white/70 mb-6 normal-case font-body leading-relaxed">
                Sign back in to pick up right where you left off managing the
                Vaultline catalog.
              </p>
              <button
                onClick={() => setIsSignUp(false)}
                className="btn border border-white/50 text-white hover:bg-signal-500 hover:border-signal-500"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback */}
      <div className="md:hidden relative z-10 w-full max-w-sm card p-8 animate-[fadeInUp_0.6s_ease-out]">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-signal-500 flex items-center justify-center">
            <FiShield className="text-white" size={16} />
          </div>
          <div>
            <p className="font-display font-bold text-sm tracking-[0.2em] text-bone leading-none">
              R-VAULTLINE
            </p>
            <p className="text-[10px] text-ash tracking-[0.3em] uppercase leading-none mt-0.5">
              Retail Systems
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setIsSignUp(false)}
            className={`flex-1 py-2 text-sm font-medium tracking-widest uppercase ${!isSignUp ? "bg-signal-500 text-white" : "bg-raised text-ash"}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className={`flex-1 py-2 text-sm font-medium tracking-widest uppercase ${isSignUp ? "bg-signal-500 text-white" : "bg-raised text-ash"}`}
          >
            Sign Up
          </button>
        </div>

        {!isSignUp ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email"
              className="input"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
            />
            <input
              type="password"
              required
              placeholder="Password"
              className="input"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Full name"
              className="input"
              value={signupForm.name}
              onChange={(e) =>
                setSignupForm({ ...signupForm, name: e.target.value })
              }
            />
            <input
              type="email"
              required
              placeholder="Email"
              className="input"
              value={signupForm.email}
              onChange={(e) =>
                setSignupForm({ ...signupForm, email: e.target.value })
              }
            />
            <input
              type="password"
              required
              placeholder="Password"
              className="input"
              value={signupForm.password}
              onChange={(e) =>
                setSignupForm({ ...signupForm, password: e.target.value })
              }
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>
        )}
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-ash tracking-widest uppercase z-10">
        © 2026 R-Vaultline Retail Systems — Internal Admin Access Only
      </p>
    </div>
  );
};

export default AuthPage;
