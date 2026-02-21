export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      {/* Синие полосы северного сияния */}
      <div
        className="absolute w-full h-full"
        style={{
          background: `
            linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.15) 20%, transparent 40%),
            linear-gradient(180deg, transparent 0%, rgba(37, 99, 235, 0.2) 30%, transparent 60%),
            linear-gradient(45deg, transparent 0%, rgba(59, 130, 246, 0.1) 25%, transparent 50%),
            linear-gradient(135deg, transparent 0%, rgba(37, 99, 235, 0.12) 35%, transparent 70%)
          `,
          backgroundSize: '200% 200%, 150% 150%, 180% 180%, 160% 160%',
          animation: 'aurora-flow 25s ease-in-out infinite',
        }}
      />
      
      {/* Дополнительные волны */}
      <div
        className="absolute w-full h-full"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(37, 99, 235, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 60%)
          `,
          backgroundSize: '120% 120%, 100% 100%, 140% 140%',
          animation: 'aurora-float 30s ease-in-out infinite',
        }}
      />
      
      {/* Редкие красные оттенки */}
      <div
        className="absolute w-full h-full"
        style={{
          background: `
            radial-gradient(ellipse at 15% 60%, rgba(239, 68, 68, 0.08) 0%, transparent 40%),
            radial-gradient(ellipse at 85% 25%, rgba(220, 38, 38, 0.06) 0%, transparent 45%),
            linear-gradient(120deg, transparent 0%, rgba(239, 68, 68, 0.05) 50%, transparent 100%)
          `,
          backgroundSize: '150% 150%, 130% 130%, 200% 200%',
          animation: 'aurora-red 35s ease-in-out infinite',
        }}
      />
      
      {/* Вертикальные полосы */}
      <div
        className="absolute w-full h-full"
        style={{
          background: `
            linear-gradient(0deg, transparent 0%, rgba(59, 130, 246, 0.12) 10%, transparent 20%, rgba(37, 99, 235, 0.1) 30%, transparent 40%),
            linear-gradient(0deg, transparent 50%, rgba(59, 130, 246, 0.08) 60%, transparent 70%, rgba(37, 99, 235, 0.12) 80%, transparent 90%)
          `,
          backgroundSize: '100% 300%, 100% 250%',
          animation: 'aurora-vertical 20s ease-in-out infinite',
        }}
      />
      
      <style>{`
        @keyframes aurora-flow {
          0%, 100% {
            background-position: 0% 0%, 0% 0%, 0% 0%, 0% 0%;
            opacity: 1;
          }
          25% {
            background-position: 50% 30%, 30% 50%, 40% 20%, 20% 60%;
            opacity: 0.8;
          }
          50% {
            background-position: 100% 60%, 60% 100%, 80% 40%, 40% 80%;
            opacity: 1;
          }
          75% {
            background-position: 30% 80%, 80% 30%, 20% 60%, 60% 20%;
            opacity: 0.9;
          }
        }
        
        @keyframes aurora-float {
          0%, 100% {
            background-position: 0% 0%, 0% 0%, 0% 0%;
            transform: translate(0, 0) scale(1);
          }
          33% {
            background-position: 30% 40%, 40% 30%, 20% 50%;
            transform: translate(20px, -30px) scale(1.05);
          }
          66% {
            background-position: 60% 80%, 80% 60%, 50% 70%;
            transform: translate(-30px, 20px) scale(0.95);
          }
        }
        
        @keyframes aurora-red {
          0%, 100% {
            background-position: 0% 0%, 0% 0%, 0% 0%;
            opacity: 0.6;
          }
          50% {
            background-position: 50% 50%, 50% 50%, 50% 50%;
            opacity: 1;
          }
        }
        
        @keyframes aurora-vertical {
          0%, 100% {
            background-position: 0% 0%, 0% 0%;
          }
          50% {
            background-position: 0% 100%, 0% 80%;
          }
        }
      `}</style>
    </div>
  );
}
