import React from "react";

const Section = ({ children, titleSection, subtitle }) => {
  return (
    <section className="mt-12">
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold">{titleSection}</h3>
        {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
        <div className="mx-auto mt-3 h-1 w-20 bg-gradient-to-r from-emerald-400 to-indigo-500 rounded-full"></div>
      </div>
      {children}
    </section>
  );
};

export default Section;
