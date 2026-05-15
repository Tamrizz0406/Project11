import React from 'react';

const Sidebar = () => {
  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-100 p-8 flex flex-col shrink-0">
      <div className="mb-12">
        <h2 className="text-2xl font-black text-indigo-900 tracking-tight">CorpAdmin</h2>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Enterprise Portal</p>
      </div>
      <nav className="space-y-2">
        <button className="w-full rounded-2xl bg-indigo-50 px-5 py-4 text-left font-bold text-indigo-600 flex items-center gap-3 transition-all hover:bg-indigo-100">
          <span className="text-xl">👥</span> Users
        </button>
        <button className="w-full rounded-2xl bg-transparent px-5 py-4 text-left font-semibold text-slate-500 flex items-center gap-3 transition-all hover:bg-slate-50">
          <span className="text-xl">📊</span> Analytics
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;