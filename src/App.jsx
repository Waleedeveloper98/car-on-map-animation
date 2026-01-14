import MapAnim from "./components/MapAnim";

export default function App() {
  return (
    <div className=" bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] flex items-center justify-center p-6 overflow-hidden">
      <div className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8 overflow-hidden">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-white">
            Route Simulation
          </h1>
          <p className="text-white/60 text-sm mt-1">
            Live vehicle movement along a dynamic path
          </p>
        </div>

        {/* Content */}
       

          <MapAnim />
         

        {/* Footer */}
        
      </div>
    </div>
  );
}
