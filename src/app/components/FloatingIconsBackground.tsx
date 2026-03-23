import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const icons = [
  {
    name: "HTML",
    color: "#E34F26",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.144 2.571l1.62 18.17 7.156 1.986 7.16-1.987 1.62-18.169h-17.556zm12.383 6.942h-7.147l.192 2.148h6.955l-.657 7.37-4.88 1.353-4.878-1.352-.315-3.528h2.155l.17 1.905 2.868.795 2.87-.796.326-3.66h-8.082l-.574-6.383h10.997l-.198 2.148z" />
      </svg>
    ),
    initialPos: { x: "10vw", y: "15vh" },
    moveRange: { x: [0, 30, -20, 0], y: [0, -40, 20, 0] },
    duration: 25,
    size: "w-16 h-16",
    parallaxSpeed: -0.1,
  },
  {
    name: "CSS",
    color: "#1572B6",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.144 2.571l1.62 18.17 7.156 1.986 7.16-1.987 1.62-18.169h-17.556zm12.383 6.942l-.574 6.383-4.878 1.352-4.88-1.353-.315-3.528h2.155l.17 1.905 2.868.795 2.87-.796.326-3.66h-4.301l-.192-2.148h4.685l.192-2.148h-7.147l-.192-2.148h9.54z" />
      </svg>
    ),
    initialPos: { x: "80vw", y: "25vh" },
    moveRange: { x: [0, -40, 30, 0], y: [0, 50, -20, 0] },
    duration: 30,
    size: "w-14 h-14",
    parallaxSpeed: -0.15,
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.571 2.571h18.858v18.858h-18.858v-18.858zm8.683 14.819c-.313-.889-.785-1.481-1.748-1.481-1.127 0-1.728.843-1.728 2.012 0 1.258.749 2.043 2.047 2.043 1.144 0 1.834-.633 2.05-1.57h1.616c-.279 1.704-1.636 2.924-3.666 2.924-2.222 0-3.805-1.468-3.805-3.411 0-2.091 1.484-3.393 3.407-3.393 1.677 0 2.993.993 3.396 2.876h-1.569zm8.508 1.246c0 1.916-1.562 3.397-3.924 3.397-2.093 0-3.528-1.077-3.812-2.827h1.564c.225.865.992 1.455 2.221 1.455 1.36 0 2.197-.736 2.197-1.785 0-1.116-1.01-1.428-2.308-1.897-1.602-.581-2.912-1.396-2.912-3.14 0-1.821 1.41-3.149 3.655-3.149 1.859 0 3.237.95 3.518 2.585h-1.554c-.179-.817-.899-1.282-1.981-1.282-1.157 0-1.89.626-1.89 1.579 0 1.047 1.082 1.353 2.378 1.83 1.636.6 2.848 1.405 2.848 3.234z" />
      </svg>
    ),
    initialPos: { x: "15vw", y: "65vh" },
    moveRange: { x: [0, 50, -30, 0], y: [0, -30, 40, 0] },
    duration: 22,
    size: "w-20 h-20",
    parallaxSpeed: -0.05,
  },
  {
    name: "React",
    color: "#61DAFB",
    svg: (
      <svg viewBox="-11.5 -10.23174 23 20.46348">
        <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    ),
    initialPos: { x: "85vw", y: "70vh" },
    moveRange: { x: [0, -50, 20, 0], y: [0, -50, 30, 0] },
    duration: 28,
    size: "w-24 h-24",
    parallaxSpeed: -0.2,
  },
  {
    name: "Python",
    color: "#3776AB",
    svg: (
      <svg viewBox="0 0 118 118" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M58.337 1.258c-28.163 0-26.47 12.198-26.47 12.198l.03 12.58h26.974v3.834H26.315S1.258 28.528 1.258 58.756c0 30.228 22.396 29.351 22.396 29.351h8.487v-12.75s-.356-14.862 14.52-14.862h26.476s13.882.264 13.882-13.626V20.126S88.625 1.258 58.337 1.258Zm-15.01 9.07a4.264 4.264 0 1 1 0 8.527 4.264 4.264 0 0 1 0-8.527ZM59.42 116.74c28.163 0 26.47-12.197 26.47-12.197l-.03-12.58H58.887v-3.834h32.556s25.056 1.342 25.056-28.886c0-30.228-22.396-29.35-22.396-29.35h-8.487v12.75s.356 14.86-14.52 14.86H44.62s-13.882-.264-13.882 13.625v26.743s-1.606 18.868 28.683 18.868Zm15.01-9.07a4.264 4.264 0 1 1 0-8.528 4.264 4.264 0 0 1 0 8.528Z" fill="currentColor"/>
      </svg>
    ),
    initialPos: { x: "50vw", y: "45vh" },
    moveRange: { x: [0, 40, -40, 0], y: [0, 30, -30, 0] },
    duration: 35,
    size: "w-16 h-16",
    parallaxSpeed: -0.08,
  },
  {
    name: "Figma",
    color: "#F24E1E",
    svg: (
      <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
        <path d="M0 47.5a9.5 9.5 0 0 1 9.5-9.5H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83"/>
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
      </svg>
    ),
    initialPos: { x: "65vw", y: "85vh" },
    moveRange: { x: [0, -30, 20, 0], y: [0, -20, 40, 0] },
    duration: 20,
    size: "w-12 h-12",
    parallaxSpeed: -0.12,
  },
  {
    name: "Tailwind",
    color: "#38B2AC",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-8.4 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C4.937 13.382 3.576 12 3.601 12z" />
      </svg>
    ),
    initialPos: { x: "25vw", y: "30vh" },
    moveRange: { x: [0, 40, -20, 0], y: [0, 30, -40, 0] },
    duration: 26,
    size: "w-20 h-20",
    parallaxSpeed: -0.18,
  }
];

function FloatingIcon({ icon, scrollY }: { icon: any, scrollY: any }) {
  const yParallax = useTransform(scrollY, [0, 3000], [0, 3000 * icon.parallaxSpeed]);

  return (
    <motion.div
      className={`absolute ${icon.size} opacity-20`}
      style={{
        left: icon.initialPos.x,
        top: icon.initialPos.y,
        color: icon.color,
        y: yParallax,
        filter: `drop-shadow(0 0 15px ${icon.color}60)`,
      }}
      animate={{
        x: icon.moveRange.x,
        y: icon.moveRange.y,
        rotate: [0, 10, -10, 0],
      }}
      transition={{
        duration: icon.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {icon.svg}
    </motion.div>
  );
}

export function FloatingIconsBackground() {
  const { scrollY } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {icons.map((icon, idx) => (
        <FloatingIcon key={idx} icon={icon} scrollY={scrollY} />
      ))}
    </div>
  );
}