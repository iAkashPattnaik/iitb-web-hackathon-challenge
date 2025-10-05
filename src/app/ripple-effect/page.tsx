"use client";

import LiquidEther from "@/components/LiquidEther";

export default function RippleEffectPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Ripple Effect
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Experience the mesmerizing liquid ether animation with interactive
            ripple effects. Move your cursor around to create beautiful fluid
            dynamics.
          </p>
        </div>

        {/* LiquidEther Component */}
        <div className="w-full max-w-6xl mx-auto">
          <div
            style={{
              width: "100%",
              height: 600,
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <LiquidEther
              colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
              mouseForce={20}
              cursorSize={100}
              isViscous={true}
              viscous={30}
              iterationsViscous={32}
              iterationsPoisson={32}
              resolution={0.5}
              isBounce={false}
              autoSpeed={0.5}
              autoIntensity={2.2}
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-3">
              <div className="w-3 h-3 rounded-full bg-purple-500 mr-3"></div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Interactive
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Move your cursor to create dynamic ripple effects and watch the
              fluid respond to your movements.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-3">
              <div className="w-3 h-3 rounded-full bg-pink-500 mr-3"></div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Auto Demo
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Enjoy the automatic demonstration mode that creates beautiful
              patterns when idle.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-3">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Fluid Dynamics
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Experience realistic fluid simulation with customized viscosity
              and physics parameters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
