import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Home } from 'lucide-react';
import { useAuthStore } from '../store';

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-neutral-200 sticky top-0 z-40">
      <div className="w-full px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition">
              <span className="text-white font-bold text-sm">Tz</span>
            </div>
            <span className="font-semibold text-neutral-900 text-lg group-hover:text-emerald-700 transition">Tazkly</span>
          </Link>

          {user && (
            <div className="flex items-center gap-8 text-sm">
              <Link
                to="/"
                className="text-neutral-600 hover:text-neutral-900 transition flex items-center gap-2"
              >
                <Home size={16} />
                Home
              </Link>
              <Link
                to="/projects"
                className="text-neutral-600 hover:text-neutral-900 transition font-medium"
              >
                Projects
              </Link>
            </div>
          )}
        </div>

        {user && (
          <div className="flex items-center gap-6">
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-sm">
              <p className="text-gray-900 font-medium">{user.name}</p>
              <p className="text-gray-500 text-xs">{user.email}</p>
            </div>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-lg"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

