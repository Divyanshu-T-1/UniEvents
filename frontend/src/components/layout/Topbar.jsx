import { useState } from "react";
import { Search, Bell, UserRound, LogOut, ChevronDown } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

function Topbar({ title, user }) {
  const [showProfile, setShowProfile] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 lg:px-8">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>

        <p className="mt-1 text-sm text-slate-500">
          Welcome back{user?.name ? `, ${user.name}` : ""}!
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <label className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 sm:flex">
          <Search size={18} className="text-slate-400" />

          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400 lg:w-48"
          />
        </label>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
        >
          <Bell size={19} />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 p-2 hover:bg-slate-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-purple-700">
              <UserRound size={20} />
            </div>

            <ChevronDown size={16} className="text-slate-500" />
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 z-50 mt-3 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
              <div className="border-b border-slate-100 pb-3">
                <p className="font-semibold text-slate-900">
                  {user?.name || "User"}
                </p>

                <p className="mt-1 break-all text-sm text-slate-500">
                  {user?.email}
                </p>

                <span className="mt-2 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-medium capitalize text-purple-700">
                  {user?.role}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
