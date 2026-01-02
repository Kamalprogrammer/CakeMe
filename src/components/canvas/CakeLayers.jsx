/* eslint-disable react/no-unknown-property */
import { useCakeStore } from '../../store/useCakeStore';
import { FLAVORS } from '../../utils/constants';
import * as THREE from 'three';
import { useMemo } from 'react';

export default function CakeLayers() {
    const { cakeConfig } = useCakeStore();
    const { shape, size, layers } = cakeConfig;

    // Geometry for layers (similar to base but thinner)
    const getGeometry = (layerShape) => {
        if (layerShape.includes('square')) {
            return new THREE.BoxGeometry(2.4, 0.4, 2.4);
        } else if (layerShape.includes('heart')) {
            // Reuse heart logic or import shared geometry logic
            // For simplicity reusing simplified heart or just scaling the base
            // Here we stick to a simple mapping or we'd need to extract the geometry creation logic
            // Let's assume layers follow the base shape.

            const x = 0, y = 0;
            const heartShape = new THREE.Shape();
            heartShape.moveTo(x + 5, y + 5);
            heartShape.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y);
            heartShape.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7);
            heartShape.bezierCurveTo(x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19);
            heartShape.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7);
            heartShape.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y);
            heartShape.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5);

            const extrudeSettings = { depth: 0.4, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 };
            const geo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
            geo.center();
            geo.scale(0.145, 0.145, 0.145);
            geo.rotateX(Math.PI);
            return geo;

        } else {
            return new THREE.CylinderGeometry(1.45, 1.45, 0.4, 32);
        }
    };

    return (
        <group>
            {layers.map((layer, index) => {
                const heightOffset = 1 + (index * 0.4) + 0.2; // Base height (1) + previous layers + half own height

                // Determine color based on flavor or type
                // If type is fruit, maybe use a specific color, else use flavor color
                let layerColor = '#ffffff';
                if (layer.type === 'cream') {
                    layerColor = FLAVORS.find(f => f.id === layer.flavor)?.color || '#ffffff';
                } else {
                    layerColor = '#e91e63'; // Fruit filling default
                }

                return (
                    <group key={layer.id} position={[0, heightOffset, 0]} scale={[size, 1, size]}>
                        <mesh geometry={getGeometry(shape)} castShadow receiveShadow>
                            <meshStandardMaterial color={layerColor} />
                        </mesh>
                    </group>
                );
            })}
        </group>
    );
}
