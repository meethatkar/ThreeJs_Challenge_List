import ProjectLists from "./components/ProjectLists"
import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css'
import { Canvas, useThree } from "@react-three/fiber"; // Added useThree
import { Text3D, Center, Environment, useProgress } from "@react-three/drei";
import { Loader } from "./components/Loader";

// --- Responsive 3D Component ---
const HeroText = () => {
  // Access the 3D viewport size
  const { viewport } = useThree();
  
  // Logic: "Is the screen smaller than 7 units?"
  // If yes, scale down based on width. If no, keep scale at 1.
  const isMobile = viewport.width < 7;
  const responsiveScale = isMobile ? viewport.width / 11 : 1;

  return (
    <Center>
      {/* Apply the calculated scale to the group */}
      <group scale={responsiveScale}>
        <Text3D
          font="/fonts/Poppins_SemiBold_Regular.json"
          size={0.8}
          height={0.2}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
          position={isMobile ? [2.8, 0.2, 0] : [0, 0.2, 0]}
        >
          Three.js & Shaders
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.8} />
        </Text3D>
        
        <Text3D
          font="/fonts/Poppins_SemiBold_Regular.json"
          size={0.3}
          height={0.1}
          // Adjusted position slightly to align better on scale
          position={isMobile ? [6, -0.7, 0] : [3.3, -0.7, 0]}
        >
          30 Days challenge
          <meshStandardMaterial color="#aaaaaa" />
        </Text3D>
      </group>
    </Center> 
  )
}

function App() {

  // 1. STATE: To track if the video is ready
  const [videoReady, setVideoReady] = useState(false);
  
  // 2. STATE: To track if the intro animation can start (everything loaded)
  const [everythingLoaded, setEverythingLoaded] = useState(false);

  // 3. HOOK: Get 3D loading progress (Fonts, Environment, Textures)
  const { active, progress } = useProgress();

  useEffect(() => {
    // Logic: If 3D is inactive (fully loaded) AND video is ready
    if (progress == 100 && videoReady) {
       setEverythingLoaded(true);
    }
  }, [progress, videoReady]);

  // LENIS SCROLL
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 2, // Adjusted: 5 is usually too slow/heavy for mobile feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);
  

  return (
    <div className="w-full relative">
      {/* LOADER */}
      <Loader isLoaded={everythingLoaded} />
      {/* CONTAINER: 
        1. 'h-dvh' handles mobile browser address bars better than h-screen.
        2. 'flex-col' stacks items vertically.
      */}
      <div className="flex flex-col items-center justify-center h-dvh w-full relative overflow-hidden">
        
        {/* CANVAS WRAPPER:
          1. h-[50vh] on mobile (gives room for text below).
          2. md:h-[60vh] on tablets/laptops.
          3. z-10 ensures it sits above video but below overlays if needed.
        */}
        <div className="w-full h-[50vh] md:h-[60vh] z-10">
          <Canvas camera={{position: [0, 0, 5], fov: 45}}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} />
            <Environment preset="city" />
            <HeroText />
          </Canvas>
        </div>

        {/* TEXT DESCRIPTION:
          1. px-6: Adds padding on sides for mobile.
          2. text-sm: Smaller text on mobile.
          3. md:text-lg: Larger text on laptop.
          4. -translate-y-10: Pulled up slightly to sit closer to 3D text.
        */}
        <p className="text-sm md:text-lg text-center max-w-2xl text-gray-400 px-6 md:px-0 -translate-y-12/8 md:-translate-y-full z-20">
          This 30-day coding challenge is about exploring the power of Three.js and shaders. I'll be creating visually stunning scenes using Three.js and applying custom shaders to enhance the visuals. Each day, I'll share a new project showcasing my progress and the techniques I've used.
        </p>

        {/* VIDEO BG */}
        <video 
          src="/main.mp4" 
          className="absolute inset-0 z-[-1] w-full h-full object-cover opacity-60 md:opacity-100" // Lower opacity on mobile for text readability
          autoPlay 
          muted 
          loop
          playsInline // CRITICAL for mobile video autoplay
          onLoadedData={() => setVideoReady(true)}
        ></video>
        
        {/* Overlay gradient */}
        <div id="overlay" className="absolute inset-0 w-full h-full bg-linear-to-b from-transparent via-black/20 to-black z-0 pointer-events-none"/>
      </div>

      <ProjectLists />
    </div> 
  )
}

export default App