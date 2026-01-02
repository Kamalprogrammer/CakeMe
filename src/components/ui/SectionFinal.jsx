import { useCakeStore } from '../../store/useCakeStore';
import OrderSummary from './OrderSummary';

export default function SectionFinal() {
    const { cakeConfig, setDecorationMessage } = useCakeStore();

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Add a Message</h3>
                <input
                    type="text"
                    maxLength={20}
                    placeholder="Happy Birthday!"
                    value={cakeConfig.message}
                    onChange={(e) => setDecorationMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
                />
                <p className="text-xs text-gray-400 mt-2 text-right">{cakeConfig.message.length}/20 characters</p>
            </div>

            <div>
                <OrderSummary />
            </div>
        </div>
    );
}
