import SectionBase from './SectionBase';
import SectionLayers from './SectionLayers';
import SectionFinal from './SectionFinal';
import { useCakeStore } from '../../store/useCakeStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Configurator() {
    const { currentStep } = useCakeStore();

    return (
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 w-full max-w-md mx-auto pointer-events-auto">
            <AnimatePresence mode="wait">
                {currentStep === 0 && (
                    <motion.div
                        key="step-0"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <SectionBase />
                    </motion.div>
                )}
                {currentStep === 1 && (
                    <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <SectionLayers />
                    </motion.div>
                )}
                {currentStep === 2 && (
                    <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <SectionFinal />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
