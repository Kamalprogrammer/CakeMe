import { create } from 'zustand';

export const useCakeStore = create((set) => ({
    // Core State
    currentStep: 0, // 0: Base, 1: Layers, 2: Final
    cakeConfig: {
        shape: 'round', // round, square, heart
        size: 1, // scale factor
        baseFlavor: 'vanilla',
        layers: [], // { id, type, flavor, position }
        toppings: [], // { id, type, position }
        decorations: [], // { id, type, text, position }
        message: '',
        totalPrice: 20
    },

    // Navigation Actions
    setStep: (step) => set({ currentStep: step }),
    nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 2) })),
    prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),

    // Cake Actions
    setShape: (shape) => set((state) => ({
        cakeConfig: { ...state.cakeConfig, shape }
    })),

    setSize: (size) => set((state) => ({
        cakeConfig: { ...state.cakeConfig, size }
    })),

    setBaseFlavor: (flavor) => set((state) => ({
        cakeConfig: { ...state.cakeConfig, baseFlavor: flavor }
    })),

    addLayer: (layer) => set((state) => ({
        cakeConfig: {
            ...state.cakeConfig,
            layers: [...state.cakeConfig.layers, { ...layer, id: Math.random().toString(36).substr(2, 9) }]
        }
    })),

    removeLayer: (id) => set((state) => ({
        cakeConfig: {
            ...state.cakeConfig,
            layers: state.cakeConfig.layers.filter(l => l.id !== id)
        }
    })),

    addTopping: (topping) => set((state) => ({
        cakeConfig: {
            ...state.cakeConfig,
            toppings: [...state.cakeConfig.toppings, { ...topping, id: Math.random().toString(36).substr(2, 9) }]
        }
    })),

    removeTopping: (id) => set((state) => ({
        cakeConfig: {
            ...state.cakeConfig,
            toppings: state.cakeConfig.toppings.filter(t => t.id !== id)
        }
    })),

    setDecorationMessage: (message) => set((state) => ({
        cakeConfig: { ...state.cakeConfig, message }
    })),

    resetCake: () => set({
        currentStep: 0,
        cakeConfig: {
            shape: 'round',
            size: 1,
            baseFlavor: 'vanilla',
            layers: [],
            toppings: [],
            decorations: [],
            message: '',
            totalPrice: 20
        }
    })
}));
