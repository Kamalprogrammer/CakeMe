/* eslint-disable react/no-unknown-property */
import { useCakeStore } from '../../store/useCakeStore';
import { useMemo } from 'react';
import * as THREE from 'three';
import { TOPPINGS } from '../../utils/constants';

export default function Toppings() {
    const { cakeConfig } = useCakeStore();
    const { shape, size, toppings, layers } = cakeConfig;

    // Base height = 1
    // Layer height = 0.4 each
    const totalHeight = 1 + (layers.length * 0.4);

    // Render toppings based on shape and size
    // Simple scatter algorithm for now

    return (
        <group position={[0, totalHeight + 0.1, 0]}> {/* Position on top of everything */}
            {toppings.map((topping, i) => {
                const toppingData = TOPPINGS.find(t => t.id === topping.type);
                if (!toppingData) return null;

                // Calculate position based on index to scatter them
                // This is a naive implementation; complex scattering would need random seeds or noise
                const angle = (i / (toppings.length + 1)) * Math.PI * 2;
                const radius = (size * 0.8) * Math.sqrt((i % 5) / 5); // Varying radius
                const x = Math.cos(angle * (i + 1)) * radius;
                const z = Math.sin(angle * (i + 1)) * radius;

                return (
                    <mesh key={topping.id} position={[x, 0, z]} castShadow>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshStandardMaterial color={toppingData.color} />
                    </mesh>
                );
            })}
        </group>
    );
}
