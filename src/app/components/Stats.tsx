import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";

interface StatProps {
  end: number;
  duration: number;
  label: string;
  suffix?: string;
}

function AnimatedStat({ end, duration, label, suffix = "" }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl text-yellow-400 mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-lg text-[#f2ddeb]">{label}</div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-[#211225] via-[#411c3e] to-[#24142e] text-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-16"
        >
          Our Impact
        </motion.h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          <AnimatedStat end={1000000} duration={2000} label="Maasai People" suffix="+" />
          <AnimatedStat end={500} duration={2000} label="Years of Heritage" suffix="+" />
          <AnimatedStat end={50} duration={2000} label="Communities" suffix="+" />
          <AnimatedStat end={10000} duration={2000} label="Visitors Annually" suffix="+" />
        </div>
      </div>
    </section>
  );
}
