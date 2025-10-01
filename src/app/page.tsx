"use client";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-900 p-6">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
        🌍 Global Issues
      </h1>
      <p className="text-lg md:text-xl text-slate-700 max-w-2xl text-center mb-8">
        The world is facing many challenges such as climate change, poverty,
        inequality, and lack of access to education. Together, we can build a
        sustainable and fair future.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-2">🌱 Climate Change</h2>
          <p className="text-slate-600 text-sm">
            Rising global temperatures, extreme weather, and environmental
            impacts caused by human activities.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-2">🤝 Poverty</h2>
          <p className="text-slate-600 text-sm">
            Millions still live in extreme poverty without basic resources like
            food, water, and shelter.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-2">📚 Education</h2>
          <p className="text-slate-600 text-sm">
            Many children worldwide lack access to quality education and
            opportunities to grow.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-2">⚕️ Health</h2>
          <p className="text-slate-600 text-sm">
            Global health issues, including pandemics, malnutrition, and
            inadequate healthcare systems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
