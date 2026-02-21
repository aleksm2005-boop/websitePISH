import { useEffect, useRef, useState } from "react";

type Cloud = {
  angle: number;
  dist: number;
  speed: number;
  radius: number;
  type: "blue" | "dark" | "red";
  pulseOffset: number;
};

class Nebula {
  private x = 0;
  private y = 0;
  private vx = 0;
  private vy = 0;
  private clouds: Cloud[] = [];
  private life = 0;
  private maxLife = 0;
  private fogAlpha = 0;
  private phase: "in" | "active" | "out" = "in";
  private lightningLife = 0;
  private lightningPath: Array<{ x: number; y: number }> = [];

  constructor(
    private getSize: () => { width: number; height: number },
    isInitial = false,
    index = 0,
    total = 1,
  ) {
    this.init();
    if (isInitial) {
      this.life = (index / total) * this.maxLife;
      this.fogAlpha = 1;
      this.phase = "active";
      this.lightningLife = 0;
    }
  }

  private init() {
    const { width, height } = this.getSize();

    this.x = width * -0.1 + Math.random() * width * 1.2;
    this.y = height * -0.1 + Math.random() * height * 1.2;

    const centerX = width / 2;
    const centerY = height / 2;
    const angleToCenter = Math.atan2(centerY - this.y, centerX - this.x);
    const angle = angleToCenter + (Math.random() - 0.5) * 2;

    const speed = Math.random() * 0.15 + 0.05;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    this.clouds = [];
    const numClouds = 6 + Math.floor(Math.random() * 4);
    for (let i = 0; i < numClouds; i++) {
      const randType = Math.random();
      let type: Cloud["type"] = "blue";
      if (randType > 0.85) type = "red";
      else if (randType > 0.55) type = "dark";

      this.clouds.push({
        angle: Math.random() * Math.PI * 2,
        dist: Math.random() * 250,
        speed: (Math.random() - 0.5) * 0.01,
        radius: 300 + Math.random() * 500,
        type,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    this.life = 0;
    this.maxLife = 1200 + Math.random() * 1200;
    this.fogAlpha = 0;
    this.phase = "in";

    this.lightningLife = 1.0;
    this.generateLightning();
  }

  private generateLightning() {
    this.lightningPath = [];
    let currX = 0;
    let currY = 0;
    this.lightningPath.push({ x: currX, y: currY });

    const angle = Math.random() * Math.PI * 2;
    const steps = 6 + Math.floor(Math.random() * 5);
    for (let i = 0; i < steps; i++) {
      const stepAngle = angle + (Math.random() - 0.5) * 1.5;
      const dist = 40 + Math.random() * 60;
      currX += Math.cos(stepAngle) * dist;
      currY += Math.sin(stepAngle) * dist;
      this.lightningPath.push({ x: currX, y: currY });
    }
  }

  update() {
    const { width, height } = this.getSize();

    this.x += this.vx;
    this.y += this.vy;

    for (const c of this.clouds) c.angle += c.speed;

    if (this.phase === "in") {
      this.fogAlpha += 0.005;
      if (this.fogAlpha >= 1) {
        this.fogAlpha = 1;
        this.phase = "active";
      }
    } else if (this.phase === "active") {
      this.life++;
      const margin = 400;
      const outOfBounds =
        this.x < -margin ||
        this.x > width + margin ||
        this.y < -margin ||
        this.y > height + margin;
      if (this.life >= this.maxLife || outOfBounds) this.phase = "out";
    } else {
      this.fogAlpha -= 0.004;
      if (this.fogAlpha <= 0) this.init();
    }

    if (this.lightningLife > 0) {
      this.lightningLife -= 0.005;
      if (this.lightningLife < 0) this.lightningLife = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D, time: number) {
    if (this.fogAlpha <= 0) return;

    for (const c of this.clouds) {
      const cx = this.x + Math.cos(c.angle) * c.dist;
      const cy = this.y + Math.sin(c.angle) * c.dist;
      const pulse = Math.sin(time * 0.5 + c.pulseOffset);

      ctx.beginPath();
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, c.radius);

      if (c.type === "dark") {
        ctx.globalCompositeOperation = "source-over";
        const alpha = (0.5 + 0.3 * pulse) * this.fogAlpha;
        grad.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
        grad.addColorStop(0.5, `rgba(0, 0, 0, ${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        ctx.globalCompositeOperation = "screen";
        let baseIntensity = (0.1 + 0.05 * pulse) * this.fogAlpha;

        let r: number, g: number, b: number;
        if (c.type === "blue") {
          r = 3;
          g = 15;
          b = 90;
        } else {
          r = 150;
          g = 10;
          b = 30;
        }

        if (this.lightningLife > 0) {
          baseIntensity += 0.08 * this.lightningLife * this.fogAlpha;
          r += 20 * this.lightningLife;
          g += 20 * this.lightningLife;
          b += 50 * this.lightningLife;
        }

        r = Math.min(255, Math.floor(r));
        g = Math.min(255, Math.floor(g));
        b = Math.min(255, Math.floor(b));

        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${baseIntensity})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${baseIntensity * 0.4})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      }

      ctx.arc(cx, cy, c.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    if (this.lightningLife > 0 && this.lightningPath.length > 0) {
      ctx.globalCompositeOperation = "screen";
      const flicker = Math.random() > 0.2 ? this.lightningLife : this.lightningLife * 0.3;
      const boltAlpha = flicker * this.fogAlpha;
      if (boltAlpha > 0.01) {
        ctx.beginPath();
        for (let i = 0; i < this.lightningPath.length; i++) {
          const pt = this.lightningPath[i];
          const px = this.x + pt.x;
          const py = this.y + pt.y;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        ctx.strokeStyle = `rgba(50, 100, 255, ${boltAlpha * 0.6})`;
        ctx.lineWidth = 2 + Math.random() * 2;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(50, 100, 255, ${boltAlpha})`;
        ctx.stroke();

        ctx.strokeStyle = `rgba(200, 230, 255, ${boltAlpha})`;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
        ctx.stroke();
      }
    }
  }
}

export default function AuroraCanvasBackground({
  showAfterFirstScreen = true,
}: {
  showAfterFirstScreen?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef<{ width: number; height: number; dpr: number }>({ width: 0, height: 0, dpr: 1 });
  const [isVisible, setIsVisible] = useState(!showAfterFirstScreen);

  useEffect(() => {
    if (!showAfterFirstScreen) return;

    const onScroll = () => {
      // Показываем фон после первого экрана (HeroSection ≈ 100vh)
      const shouldShow = window.scrollY >= Math.max(0, window.innerHeight - 1);
      setIsVisible(shouldShow);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfterFirstScreen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const getSize = () => ({ width: stateRef.current.width, height: stateRef.current.height });

    const nebulae: Nebula[] = [];
    const NUM_NEBULAE = 8;
    for (let i = 0; i < NUM_NEBULAE; i++) nebulae.push(new Nebula(getSize, true, i, NUM_NEBULAE));

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = window.innerWidth;
      const height = window.innerHeight;

      stateRef.current = { width, height, dpr };

      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
    };

    let time = 0;
    const animate = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, stateRef.current.width, stateRef.current.height);

      for (const nebula of nebulae) {
        nebula.update();
        nebula.draw(ctx, time);
      }

      time += 0.015;
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize, { passive: true });
    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 600ms ease",
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

