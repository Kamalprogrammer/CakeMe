/* eslint-disable react/no-unknown-property */
import { useThree } from '@react-three/fiber';
import { useCakeStore } from '../../store/useCakeStore';
import { FLAVORS } from '../../utils/constants';
import * as THREE from 'three';
import { useMemo } from 'react';

export default function CakeBase() {
    const { cakeConfig } = useCakeStore();
    const { shape, size, baseFlavor } = cakeConfig;

    const flavorColor = useMemo(() => {
        return FLAVORS.find(f => f.id === baseFlavor)?.color || '#f3e5ab';
    }, [baseFlavor]);

    const geometry = useMemo(() => {
        if (shape === 'square') {
            return new THREE.BoxGeometry(2.5, 1, 2.5);
        } else if (shape === 'heart') {
            const x = 0, y = 0;
            const heartShape = new THREE.Shape();
            heartShape.moveTo(x + 5, y + 5);
            heartShape.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y);
            heartShape.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7);
            heartShape.bezierCurveTo(x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19);
            heartShape.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7);
            heartShape.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y);
            heartShape.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5);

            const extrudeSettings = { depth: 1, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.1, bevelThickness: 0.1 };
            const geo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
            geo.center(); // Center the heart
            geo.scale(0.15, 0.15, 0.15); // Scale it down to match other shapes
            geo.rotateX(Math.PI); // Flip it to sit flat
            return geo;
        } else {
            // Default Round
            return new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
        }
    }, [shape]);

    return (
        <group scale={[size, 1, size]} position={[0, 0.5, 0]}>
            <mesh geometry={geometry} castShadow receiveShadow>
                <meshStandardMaterial color={flavorColor} roughness={0.5} />
            </mesh>
        </group>
    );
}
