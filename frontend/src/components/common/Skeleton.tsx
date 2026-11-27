import { motion } from "framer-motion";

interface SkeletonProps {
  className?: string;
  duration?: number;
}

export const Skeleton = ({ className, duration = 1.5 }: SkeletonProps) => {
  return (
    <motion.div
      initial={{ opacity: 0.4 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: duration,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      className={`bg-base-surface-200 rounded-full ${className}`}
    />
  );
};
