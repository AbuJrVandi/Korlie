import { motion, useScroll, useTransform, HTMLMotionProps } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface MotionImageProps extends Omit<HTMLMotionProps<"img">, "ref"> {
  containerClassName?: string;
  enableParallax?: boolean;
  enableScale?: boolean;
}

export function MotionImage({ 
  src, 
  alt, 
  className, 
  containerClassName,
  enableParallax = false,
  enableScale = true,
  ...props 
}: MotionImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <div 
      ref={ref} 
      className={cn("overflow-hidden relative", containerClassName)}
    >
      <motion.img
        src={src}
        alt={alt}
        className={cn("w-full h-full object-cover", className)}
        style={{
          y: enableParallax ? y : 0,
          scale: enableScale ? scale : 1,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        {...props}
      />
      <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-inherit pointer-events-none" />
    </div>
  );
}
