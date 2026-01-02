import { useCakeStore } from '../../store/useCakeStore';
import { CAKE_SHAPES, FLAVORS, CAKE_SIZES } from '../../utils/constants';
import { motion } from 'framer-motion';

export default function SectionBase() {
    const { cakeConfig, setShape, setBaseFlavor, setSize } = useCakeStore();

    return (
        <div className="space-y-6">
            {/* Shape Selection */}
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Choose Shape</h3>
                <div className="flex gap-4">
                    {CAKE_SHAPES.map((shape) => (
                        <motion.button
                            key={shape.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShape(shape.id)}
                            className={`px-4 py-2 rounded-xl border-2 transition-all ${cakeConfig.shape === shape.id
                                    ? 'border-pink-500 bg-pink-50 text-pink-700'
                                    : 'border-gray-200 text-gray-600 hover:border-pink-200'
                                }`}
                        >
                            {shape.name}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Flavor Selection */}
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Base Flavor</h3>
                <div className="grid grid-cols-3 gap-3">
                    {FLAVORS.map((flavor) => (
                        <button
                            key={flavor.id}
                            onClick={() => setBaseFlavor(flavor.id)}
                            className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${cakeConfig.baseFlavor === flavor.id
                                    ? 'border-pink-500 ring-1 ring-pink-500 bg-white'
                                    : 'border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            <div
                                className="w-6 h-6 rounded-full border border-gray-100 shadow-sm"
                                style={{ backgroundColor: flavor.color }}
                            />
                            <span className="text-sm text-gray-700">{flavor.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Size Selection */}
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Size</h3>
                <div className="flex gap-2">
                    {CAKE_SIZES.map((size) => (
                        <motion.button
                            key={size.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSize(size.id)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${cakeConfig.size === size.id
                                    ? 'bg-pink-500 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {size.name}
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
}
