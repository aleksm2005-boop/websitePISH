export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dark red blob */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: "radial-gradient(circle, hsl(0, 60%, 15%) 0%, transparent 70%)",
          top: "20%",
          left: "10%",
          animation: "blob-float 25s ease-in-out infinite",
        }}
      />
      {/* Dark blue blob */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-25 blur-[100px]"
        style={{
          background: "radial-gradient(circle, hsl(220, 70%, 12%) 0%, transparent 70%)",
          top: "50%",
          right: "5%",
          animation: "blob-float 30s ease-in-out infinite reverse",
        }}
      />
      {/* Another dark blob */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full opacity-15 blur-[140px]"
        style={{
          background: "radial-gradient(circle, hsl(240, 40%, 8%) 0%, transparent 70%)",
          bottom: "10%",
          left: "40%",
          animation: "blob-float 35s ease-in-out infinite 5s",
        }}
      />
      {/* Small red accent */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
        style={{
          background: "radial-gradient(circle, hsl(350, 50%, 12%) 0%, transparent 70%)",
          top: "70%",
          left: "60%",
          animation: "blob-float 20s ease-in-out infinite 10s",
        }}
      />
    </div>
  );
}
