import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";

export const Loader = ({isLoaded}) => {  
  const { active, progress } = useProgress();
  const [fakeProgress, setFakeProgress] = useState(0);

  useEffect(() => {
    let interval;

    // Only run if we haven't reached 100% yet
    if (fakeProgress < 100) {
      interval = setInterval(() => {
        setFakeProgress((prev) => {
          // 1. If real load is NOT done, stall the loader at 90%
          if (!isLoaded && prev >= 90) {
            return 90; 
          }
          
          // 2. If real load IS done, let it finish to 100%
          return prev %2===0 ? prev + 1 : prev+3; 
        });
      }, 100); // Adjust speed here
    }

    // CLEANUP: This kills the timer when the component unmounts or updates
    return () => clearInterval(interval);
    
  }, [fakeProgress, isLoaded]); // Re-run logic if loading state changes

  return (
    <div 
      className={`loader-wrapper fixed inset-0 z-50 bg-black flex items-center justify-center transition-opacity duration-1000 ${fakeProgress>=100 ? "opacity-0 pointer-events-none display-none" : "opacity-100"}`}
    >
      <div className="text-white text-3xl font-bold flex flex-col items-center gap-2">
        <img src="/loader.png" alt="" className={"loader w-4/12 h-4/12"} />
        Loading... {Math.round(fakeProgress)}%
      </div>
    </div>
  );
};