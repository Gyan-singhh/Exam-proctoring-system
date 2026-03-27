import React from "react";

function Loader({ message = "Loading..." }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-800 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-teal-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="text-slate-400 text-sm mt-4">{message}</p>
      </div>
    </div>
  );
}

export default Loader;
