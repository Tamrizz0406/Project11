import React, { useState } from 'react';

const AddUser = ({ open, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [status, setStatus] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-[440px] rounded-[32px] bg-white p-10 shadow-2xl ring-1 ring-slate-200 animate-in zoom-in-95 duration-200">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Add New User</h3>
          <button onClick={onClose} className="h-10 w-10 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors">✕</button>
        </div>
        
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Full Name</label>
            <input
              value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-medium outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Age</label>
            <input
              value={age} onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 25" type="number"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-medium outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Initial Status</label>
            <select
              value={status ? 'online' : 'offline'}
              onChange={(e) => setStatus(e.target.value === 'online')}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-medium outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4">
            <button onClick={onClose} className="flex-1 rounded-2xl border border-slate-200 py-4 font-bold text-slate-500 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={() => onAdd({name, age: Number(age), status, avatar: `https://i.pravatar.cc/150?u=${Date.now()}`})} className="flex-1 rounded-2xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">Create Account</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUser;