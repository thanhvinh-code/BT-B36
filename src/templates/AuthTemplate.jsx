import React from "react";
import { Outlet } from "react-router-dom";

const AuthTemplate = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 flex items-center justify-center p-6">
      <Outlet />
    </div>
  );
};

export default AuthTemplate;
