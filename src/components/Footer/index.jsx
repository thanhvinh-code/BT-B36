import React from "react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-500">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} MovieBC. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="hover:text-slate-700" href="#">Privacy</a>
            <a className="hover:text-slate-700" href="#">Terms</a>
            <a className="hover:text-slate-700" href="#">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
