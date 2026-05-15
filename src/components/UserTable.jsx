import React from 'react';
import UserRow from './UserRow';

const UserTable = ({ users = [], onDelete, onUpdate }) => (
  <div className="overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-xl shadow-slate-200/50">
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-50/50 border-b border-slate-100">
        <tr className="text-slate-400 font-bold uppercase tracking-wider">
          <th className="px-8 py-5">Profile</th>
          <th className="px-6 py-5">Full Name</th>
          <th className="px-6 py-5">Age</th>
          <th className="px-6 py-5">Status</th>
          <th className="px-6 py-5 text-center">Toggle</th>
          <th className="px-8 py-5 text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-50">
        {users.map(user => (
          <UserRow key={user.id} user={user} onDelete={onDelete} onUpdate={onUpdate} />
        ))}
      </tbody>
    </table>
  </div>
);

export default UserTable;