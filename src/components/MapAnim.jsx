import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(MotionPathPlugin);

const MapAnim = () => {
  const carRef = useRef(null);

  useLayoutEffect(() => {
    gsap.set(carRef.current, { clearProps: "all" });

    gsap.to(carRef.current, {
      motionPath: {
        path: "#mapPath",
        align: "#mapPath",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
      },
      duration: 10,
      ease: "none",
      repeat: -1,
      invalidateOnRefresh: true,
    });
  }, []);

  return (
    <div className="w-full h-fit bg-black flex items-center justify-center gap-5 pt-20 overflow-hidden">
      <svg
        style={{
          overflow: "visible",
        }}
        width={314}
        height={400}
        viewBox="0 0 314 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M197.388 88.0005C197.388 88.0005 210.888 42.5005 233.388 14.5005C255.888 -13.4995 304.888 27.0005 302.888 59.0005C300.888 91.0005 263.648 89.9653 258.388 118.501C250.861 159.328 320.888 180.501 309.888 211.501C298.888 242.501 37.8875 235.5 29.3876 211.501C20.8878 187.501 75.8878 181.001 77.3876 159.501C78.8875 138 -12.1126 71.0005 3.88762 42.5005C19.8878 14.0005 34.3878 21.5005 43.8876 26.5005C53.3874 31.5005 48.3362 81.6743 74.3876 88.0005C108.375 96.2539 64.4132 1.74267 99.3876 2.00053C127.748 2.20962 137.573 31.4707 144.388 59.0005C149.515 79.7161 122.645 101.641 140.388 113.501C155.907 123.874 186.388 100.501 186.388 100.501"
          stroke="#565656"
          strokeWidth={5}
          strokeLinecap="round"
          id="mapPath"
        />
        <image ref={carRef} href="/redcar.png" width={40} x={190} y={100} style={{
          transformBox:"fill-box",
          transformOrigin:"center"
        }}/>
      </svg>
    </div>
  );
};

export default MapAnim;
