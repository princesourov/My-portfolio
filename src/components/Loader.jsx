import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="relative h-16 w-16">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue border-r-cyan"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
              />
              <span className="absolute inset-3 rounded-full bg-grad-primary opacity-70 blur-[6px]" />
            </div>
            <motion.p
              className="font-mono text-xs tracking-[0.3em] text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              BUILDING&nbsp;UI&hellip;
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
