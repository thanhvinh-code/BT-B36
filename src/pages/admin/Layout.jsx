import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  const link = (to, label) => (
    <NavLink to={to} className={({isActive}) => `px-3 py-2 rounded-lg ${isActive?'bg-emerald-600 text-white':'bg-white dark:bg-zinc-800'}`}>
      {label}
    </NavLink>
  );
  return (
    <div className="py-6">
      <div className="flex gap-2 mb-4">{link('/admin/users','Users')}{link('/admin/films','Films')}{link('/admin/showtimes','Showtimes')}</div>
      <div className="card p-4"><Outlet/></div>
    </div>
  )
}
