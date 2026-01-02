/* eslint-disable react/no-unknown-property */
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import CakeBase from './CakeBase';
import CakeLayers from './CakeLayers';
import Toppings from './Toppings';
import CakeLabel from './CakeLabel';
import { Suspense } from 'react';

export default function Experience() {
    return (
        <Canvas shadows camera={{ position: [4, 4, 6], fov: 45 }}>
            <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6} contactShadow={{ opacity: 0.5, blur: 2 }}>
                    <CakeBase />
                    <CakeLayers />
                    <Toppings />
                    <CakeLabel />
                </Stage>
                <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
            </Suspense>
        </Canvas>
    );
}
