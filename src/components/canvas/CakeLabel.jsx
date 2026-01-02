/* eslint-disable react/no-unknown-property */
import { Text } from '@react-three/drei';
import { useCakeStore } from '../../store/useCakeStore';

export default function CakeLabel() {
    const { cakeConfig } = useCakeStore();
    const { message, layers, size } = cakeConfig;

    // Calculate height to place text slightly above the cake or on the side
    // Let's place it floating above for now, or on a little card
    const totalHeight = 1 + (layers.length * 0.4) + 0.5;

    if (!message) return null;

    return (
        <group position={[0, totalHeight, 0]}>
            <Text
                font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
                fontSize={0.5 * size}
                color="#d81b60"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#ffffff"
            >
                {message}
            </Text>
        </group>
    );
}
