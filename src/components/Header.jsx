import React from 'react';

const Header = ({ onOpenAdd }) => {
  return (
    <header className="h-24 bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-10 w-full border-b border-slate-100">
      <div className="relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input
          type="search"
          placeholder="Search for users..."
          className="w-80 rounded-2xl border border-slate-200 bg-slate-50 px-12 py-3 text-sm font-medium outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
        />
      </div>
      <div className="flex items-center gap-6">
        <button
          onClick={onOpenAdd}
          className="rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:scale-105 active:scale-95"
        >
          + Add New User
        </button>
        <div className="h-10 w-10 overflow-hidden rounded-2xl border-2 border-slate-100 ring-2 ring-slate-50">
          <img src="https://i.pravatar.cc/150?u=me" alt="User" className="h-full w-full object-cover" />
        </div>
      </div>
    </header>
  );
};

export default Header;