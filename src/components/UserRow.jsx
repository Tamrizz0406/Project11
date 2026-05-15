import React, { useState } from 'react';

const UserRow = ({ user, onDelete, onUpdate }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <tr className="group transition-colors hover:bg-slate-50/80">
      <td className="px-8 py-4">
        <img src={user.avatar} className="h-12 w-12 rounded-2xl shadow-sm object-cover ring-2 ring-white" alt="" />
      </td>
      <td className="px-6 py-4 font-bold text-slate-800">{user.name}</td>
      <td className="px-6 py-4 font-medium text-slate-500">{user.age} y.o.</td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
          user.status ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full ${user.status ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          {user.status ? 'Active' : 'Offline'}
        </span>
      </td>
      <td className="px-6 py-4 text-center">
        <input
          type="checkbox"
          checked={user.status}
          onChange={() => onUpdate({ ...user, status: !user.status })}
          className="h-5 w-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer"
        />
      </td>
      <td className="px-8 py-4 text-right relative">
        <button onClick={() => setShowMenu(!showMenu)} className="text-slate-400 hover:text-indigo-600 font-bold text-xl p-2 transition-colors">⋮</button>
        {showMenu && (
          <div className="absolute right-8 top-12 z-50 w-40 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl ring-1 ring-slate-900/5 animate-in fade-in zoom-in duration-150">
            <button className="w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">📝 Edit</button>
            <button onClick={() => onDelete(user.id)} className="w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50">🗑️ Delete</button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default UserRow;