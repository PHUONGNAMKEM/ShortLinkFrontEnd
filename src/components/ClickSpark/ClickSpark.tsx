import { Dot, ShipWheel, Snowflake, Sun, SunSnow } from 'lucide-react';
import React, { useRef, useEffect, useCallback } from 'react';

interface ClickSparkProps {
    sparkColor?: string;
    sparkSize?: number;
    sparkRadius?: number;
    sparkCount?: number;
    duration?: number;
    easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
    extraScale?: number;
    // NEW: background speckles
    dotsCount?: number;          // số lượng nốt trắng
    dotsMinSize?: number;        // bán kính nhỏ nhất
    dotsMaxSize?: number;        // bán kính lớn nhất
    dotsBaseOpacity?: number;    // độ mờ nền, 0..1
    dotsTwinkle?: boolean;       // bật hiệu ứng nhấp nháy
    dotsTwinkleSpeed?: number;   // tốc độ nhấp nháy
    children?: React.ReactNode;
}

interface Spark {
    x: number;
    y: number;
    angle: number;
    startTime: number;
}

interface Dot {
    x: number;
    y: number;
    r: number;
    phase: number;   // pha để twinkle lệch nhau
    speed: number;   // tốc độ twinkle riêng
}

const ClickSpark: React.FC<ClickSparkProps> = ({
    sparkColor = '#fff',
    sparkSize = 10,
    sparkRadius = 15,
    sparkCount = 8,
    duration = 400,
    easing = 'ease-out',
    extraScale = 1.0,
    // defaults cho dots
    dotsCount = 60,
    dotsMinSize = 0.5,
    dotsMaxSize = 1.6,
    dotsBaseOpacity = 0.35,
    dotsTwinkle = true,
    dotsTwinkleSpeed = 1.0,
    children
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sparksRef = useRef<Spark[]>([]);
    const dotsRef = useRef<Dot[]>([]);
    const startTimeRef = useRef<number | null>(null);

    // Create / regenerate dots based on canvas size
    const regenerateDots = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const width = canvas.width;
        const height = canvas.height;

        const rand = (min: number, max: number) => Math.random() * (max - min) + min;

        const dots: Dot[] = Array.from({ length: dotsCount }, () => ({
            x: rand(0, width),
            y: rand(0, height),
            r: rand(dotsMinSize, dotsMaxSize),
            phase: Math.random() * Math.PI * 2,
            speed: rand(0.6, 1.4) * dotsTwinkleSpeed
        }));

        dotsRef.current = dots;
    }, [dotsCount, dotsMinSize, dotsMaxSize, dotsTwinkleSpeed]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const parent = canvas.parentElement;
        if (!parent) return;

        let resizeTimeout: NodeJS.Timeout;

        const resizeCanvas = () => {
            const { width, height } = parent.getBoundingClientRect();
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                regenerateDots(); // regenerate dots to fit new size
            }
        };

        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resizeCanvas, 100);
        };

        const ro = new ResizeObserver(handleResize);
        ro.observe(parent);

        resizeCanvas();

        return () => {
            ro.disconnect();
            clearTimeout(resizeTimeout);
        };
    }, [regenerateDots]);

    const easeFunc = useCallback(
        (t: number) => {
            switch (easing) {
                case 'linear':
                    return t;
                case 'ease-in':
                    return t * t;
                case 'ease-in-out':
                    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
                default:
                    return t * (2 - t);
            }
        },
        [easing]
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;

        const draw = (timestamp: number) => {
            if (!startTimeRef.current) {
                startTimeRef.current = timestamp;
            }
            const t = (timestamp - (startTimeRef.current ?? 0)) / 1000; // seconds

            // Clear frame
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // ---- Draw background dots (speckles) ----
            // twinkle alpha: baseOpacity ± nhỏ
            for (const d of dotsRef.current) {
                let alpha = dotsBaseOpacity;
                if (dotsTwinkle) {
                    // dao động nhẹ 0.15 biên độ
                    const tw = Math.sin(d.phase + t * d.speed) * 0.15;
                    alpha = Math.max(0, Math.min(1, dotsBaseOpacity + tw));
                }
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${alpha})`;
                ctx.fill();
            }

            // ---- Draw sparks (click bursts) ----
            sparksRef.current = sparksRef.current.filter((spark: Spark) => {
                const elapsed = timestamp - spark.startTime;
                if (elapsed >= duration) {
                    return false;
                }

                const progress = elapsed / duration;
                const eased = easeFunc(progress);

                const distance = eased * sparkRadius * extraScale;
                const lineLength = sparkSize * (1 - eased);

                const x1 = spark.x + distance * Math.cos(spark.angle);
                const y1 = spark.y + distance * Math.sin(spark.angle);
                const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
                const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

                ctx.strokeStyle = sparkColor;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();

                return true;
            });

            animationId = requestAnimationFrame(draw);
        };

        // Ensure dots exist at start
        if (dotsRef.current.length === 0) regenerateDots();

        animationId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, [
        sparkColor,
        sparkSize,
        sparkRadius,
        sparkCount,
        duration,
        easeFunc,
        extraScale,
        dotsBaseOpacity,
        dotsTwinkle,
        regenerateDots
    ]);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>): void => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const now = performance.now();
        const newSparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
            x,
            y,
            angle: (2 * Math.PI * i) / sparkCount,
            startTime: now
        }));

        sparksRef.current.push(...newSparks);
    };

    return (
        <div className="relative" onClick={handleClick}>
            <div className='text-white absolute top-2.5 left-48'><Dot /></div>
            <div className='text-white absolute top-7 left-1.5 md:top-2.5 md:left-250'><Dot /></div>
            <div className='absolute text-white md:top-200 md:left-48'><Dot /></div>
            <div className='absolute text-white md:top-178 md:left-250'><Dot /></div>
            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
            {children}
        </div>
    );
};

export default ClickSpark;
