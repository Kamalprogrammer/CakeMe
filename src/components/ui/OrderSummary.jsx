import { useCakeStore } from '../../store/useCakeStore';
import { CAKE_SHAPES, CAKE_SIZES, FLAVORS, TOPPINGS, LAYERS_TYPE } from '../../utils/constants';

export default function OrderSummary() {
    const { cakeConfig } = useCakeStore();
    const { shape, size, baseFlavor, layers, toppings, message } = cakeConfig;

    // Calculate Total Price
    const basePrice = 20; // Base starting price
    const shapePrice = CAKE_SHAPES.find(s => s.id === shape)?.price || 0;
    const sizePrice = CAKE_SIZES.find(s => s.id === size)?.price || 0;
    const flavorPrice = FLAVORS.find(f => f.id === baseFlavor)?.price || 0;

    const layersPrice = layers.reduce((acc, layer) => {
        // Simplifying layer pricing
        return acc + 5;
    }, 0);

    const toppingsPrice = toppings.reduce((acc, topping) => {
        const t = TOPPINGS.find(to => to.id === topping.type);
        return acc + (t?.price || 0);
    }, 0);

    const totalPrice = basePrice + shapePrice + sizePrice + flavorPrice + layersPrice + toppingsPrice;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100 h-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Order Summary</h3>

            <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                    <span>Base ({shape}, {CAKE_SIZES.find(s => s.id === size)?.name})</span>
                    <span>${basePrice + shapePrice + sizePrice}</span>
                </div>
                <div className="flex justify-between">
                    <span>Flavor ({FLAVORS.find(f => f.id === baseFlavor)?.name})</span>
                    <span>${flavorPrice}</span>
                </div>

                {layers.length > 0 && (
                    <div className="flex justify-between">
                        <span>Layers (x{layers.length})</span>
                        <span>${layersPrice}</span>
                    </div>
                )}

                {toppings.length > 0 && (
                    <div className="flex justify-between">
                        <span>Toppings (x{toppings.length})</span>
                        <span>${toppingsPrice}</span>
                    </div>
                )}

                {message && (
                    <div className="flex justify-between text-pink-600 italic">
                        <span>Message</span>
                        <span>Free</span>
                    </div>
                )}
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-2xl font-bold text-pink-600">${totalPrice.toFixed(2)}</span>
            </div>
        </div>
    );
}
