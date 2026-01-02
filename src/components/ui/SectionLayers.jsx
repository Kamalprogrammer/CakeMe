import { useCakeStore } from '../../store/useCakeStore';
import { LAYERS_TYPE, FLAVORS, TOPPINGS } from '../../utils/constants';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function SectionLayers() {
    const { cakeConfig, addLayer, removeLayer, addTopping, removeTopping } = useCakeStore();

    return (
        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
            {/* Layers Section */}
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Add Layers</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                    {/* Add Cream Layer Button */}
                    <button
                        onClick={() => addLayer({ type: 'cream', flavor: 'vanilla' })}
                        className="flex items-center gap-2 px-3 py-2 bg-pink-100 text-pink-700 rounded-lg text-sm font-medium hover:bg-pink-200 transition-colors"
                    >
                        <Plus size={16} /> Add Cream Layer
                    </button>
                </div>

                {/* List of Added Layers */}
                <div className="space-y-2">
                    {cakeConfig.layers.map((layer, index) => (
                        <motion.div
                            key={layer.id}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-gray-50 p-3 rounded-lg flex items-center justify-between border border-gray-100"
                        >
                            <div className="flex items-center gap-3">
                                <span className="bg-gray-200 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">
                                    {index + 1}
                                </span>
                                <span className="text-sm text-gray-700 capitalize">{layer.type} Layer</span>
                            </div>
                            <button
                                onClick={() => removeLayer(layer.id)}
                                className="text-red-400 hover:text-red-600 p-1"
                            >
                                <Trash2 size={16} />
                            </button>
                        </motion.div>
                    ))}
                    {cakeConfig.layers.length === 0 && (
                        <p className="text-gray-400 text-sm italic">No extra layers added.</p>
                    )}
                </div>
            </div>

            <div className="border-t border-gray-100 my-4" />

            {/* Toppings Section */}
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Toppings</h3>
                <div className="grid grid-cols-2 gap-3">
                    {TOPPINGS.map((topping) => (
                        <button
                            key={topping.id}
                            onClick={() => addTopping({ type: topping.id })}
                            className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all text-left"
                        >
                            <div
                                className="w-8 h-8 rounded-full border border-gray-100 shadow-sm flex-shrink-0"
                                style={{ backgroundColor: topping.color }}
                            />
                            <span className="text-sm font-medium text-gray-600">{topping.name}</span>
                        </button>
                    ))}
                </div>

                {/* Active Toppings Count */}
                <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Selected Toppings</h4>
                    <div className="flex flex-wrap gap-2">
                        {cakeConfig.toppings.map((t, i) => (
                            <motion.span
                                key={t.id}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full flex items-center gap-1"
                            >
                                {TOPPINGS.find(to => to.id === t.type)?.name}
                                <button onClick={() => removeTopping(t.id)} className="hover:text-red-600">×</button>
                            </motion.span>
                        ))}
                        {cakeConfig.toppings.length === 0 && (
                            <p className="text-gray-400 text-xs">Tap toppings above to add.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
