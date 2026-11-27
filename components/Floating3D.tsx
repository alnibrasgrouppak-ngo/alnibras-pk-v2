"use client";

export default function Floating3D() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* Concentric Orbital Ring */}
      <div className="cosmic-ring-slow absolute top-1/4 -right-16 w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-[#E8B84B]/15 flex items-center justify-center">
        <div className="w-[85%] h-[85%] rounded-full border border-[#5A9BD5]/15 border-dashed" />
        <div className="absolute w-2.5 h-2.5 bg-[#E8B84B]/70 rounded-full top-6 left-1/4" />
      </div>

      {/* Geometric Wireframe Ring */}
      <div className="cosmic-orb-drift absolute bottom-1/4 -left-16 w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-[#5A9BD5]/15 flex items-center justify-center">
        <div className="w-[70%] h-[70%] rounded-full border border-white/[0.08]" />
        <div className="w-[45%] h-[45%] rounded-full border border-[#E8B84B]/20 border-dotted" />
        <div className="absolute w-full h-[1px] bg-white/[0.06] rotate-45" />
        <div className="absolute w-full h-[1px] bg-white/[0.06] -rotate-45" />
      </div>

      {/* Ambient Atmospheric Glow */}
      <div className="cosmic-orb-drift absolute top-1/3 left-1/4 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-[#5A9BD5]/[0.04] blur-[90px]" />
    </div>
  );
}
