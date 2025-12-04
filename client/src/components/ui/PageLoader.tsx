import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

interface PageLoaderProps {
    isLoading: boolean;
}

export function PageLoader({ isLoading }: PageLoaderProps) {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-24 h-24 sm:w-32 sm:h-32 relative"
                    >
                        <img
                            src={logoImage}
                            alt="Korlie"
                            className="w-full h-full object-contain invert"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
