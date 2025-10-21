// import React from "react";

// const Section2 = () => {
//   return (
//     <div className="w-full h-[920px] overflow-hidden">
//       <video
//         src="/33103-395456671.mp4"
//         className="w-full h-[820px] object-cover"
//         autoPlay
//         muted
//         loop
//         playsInline
//       >
//      <h1 className="text-[#FFFFFF] text-[32px] font-aeonik-medium">
//          Everyone
//         Connect, explore, and enjoy a space made for you.
//      </h1>
//       </video>
//     </div>
//   );
// };

// export default Section2;





// import React from "react";

// const Section2 = () => {
//   return (
//    <div>
//      <div className="relative w-full h-[920px] overflow-hidden">
//       {/* Background Video */}
//       <video
//         src="/33103-395456671.mp4"
//         className="absolute top-0 left-0 w-full h-full object-cover"
//         autoPlay
//         muted
//         loop
//         playsInline
//       ></video>

//       {/* Centered Text */}
//       <div className="absolute inset-0 flex items-center justify-center bg-black/30">
//         <h1 className="text-[#FFFFFF] text-[32px] font-aeonik-medium text-center leading-[1.3] px-4">
//           Everyone <br />
//           Connect, explore, and enjoy a space made for you.
//         </h1>
//       </div>
//     </div>
//      <div className="relative w-full h-[920px] overflow-hidden">
//       {/* Background Video */}
//       <video
//         src="/video.mp4"
//         className="absolute top-0 left-0 w-full h-full object-cover"
//         autoPlay
//         muted
//         loop
//         playsInline
//       ></video>

//       {/* Centered Text */}
//       <div className="absolute inset-0 flex items-center justify-center bg-black/30">
//         <h1 className="text-[#FFFFFF] text-[32px] font-aeonik-medium text-center leading-[1.3] px-4">
//           Express, engage, and grow your audience with ease.
//         </h1>
//       </div>
//     </div>
//    </div>
//   );
// };

// export default Section2;



// "use client";
// import React, { useEffect, useRef, useState } from "react";

// const Section2 = () => {
//   const sectionRef = useRef(null);
//   const firstVideoRef = useRef(null);
//   const secondVideoRef = useRef(null);
//   const [scrollProgress, setScrollProgress] = useState(0); // 0 = top, 1 = bottom of sticky scroll

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!sectionRef.current) return;

//       const rect = sectionRef.current.getBoundingClientRect();
//       const windowHeight = window.innerHeight;

//       // Sticky container scroll progress (0 → 1)
//       const progress = Math.min(Math.max(-rect.top / windowHeight, 0), 1);
//       setScrollProgress(progress);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Autoplay videos
//   useEffect(() => {
//     if (firstVideoRef.current) firstVideoRef.current.play().catch(() => {});
//     if (secondVideoRef.current) secondVideoRef.current.play().catch(() => {});
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative w-full"
//       style={{ height: "250vh" }} // sticky + scrollable transition
//     >
//       {/* Sticky full-screen container */}
//       <div className="sticky top-0 h-screen w-full overflow-hidden">
//         {/* First video */}
//         <video
//           ref={firstVideoRef}
//           src="/33103-395456671.mp4"
//           muted
//           playsInline
//           preload="auto"
//           className="absolute top-0 left-0 w-full h-full object-cover"
//           style={{
//             opacity: 1, // keep video visible during scroll
//             pointerEvents: "none",
//           }}
//         />

//         {/* Second video */}
//         <video
//           ref={secondVideoRef}
//           src="/video.mp4"
//           muted
//           playsInline
//           loop
//           preload="auto"
//           className="absolute top-0 left-0 w-full h-full object-cover"
//           style={{
//             opacity: scrollProgress, // fade in based on scroll
//             pointerEvents: "none",
//           }}
//         />

//         {/* Overlay Text */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           <h1
//             className="text-white text-[32px] text-center font-aeonik-medium leading-[1.3] px-4 absolute"
//             style={{
//               opacity: 1 - scrollProgress, // fade out first text
//               transition: "opacity 0.1s",
//             }}
//           >
//             Everyone <br />
//             Connect, explore, and enjoy a space made for you.
//           </h1>
//           <h1
//             className="text-white text-[32px] text-center font-aeonik-medium leading-[1.3] px-4 absolute"
//             style={{
//               opacity: scrollProgress, // fade in second text
//               transition: "opacity 0.1s",
//             }}
//           >
//             Express, engage, and grow your audience with ease.
//           </h1>
//         </div>
//       </div>

//       {/* Normal scroll resumes */}
//       <div className="h-screen flex items-center justify-center">
//         <h2 className="text-[28px] text-[#1A1A1A]">
//           Normal scrolling resumes here ↓
//         </h2>
//       </div>
//     </section>
//   );
// };

// export default Section2;










"use client";
import React, { useEffect, useRef, useState } from "react";

const Section2 = () => {
  const sectionRef = useRef(null);
  const firstVideoRef = useRef(null);
  const secondVideoRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress (0 → 1)
      const progress = Math.min(Math.max(-rect.top / windowHeight, 0), 1);
      setScrollProgress(progress);

      // Snap threshold — halfway
      if (progress >= 0.5 && !showSecond) {
        setShowSecond(true);
      } else if (progress < 0.5 && showSecond) {
        setShowSecond(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showSecond]);

  // Ensure autoplay works properly
  useEffect(() => {
    if (firstVideoRef.current) firstVideoRef.current.play().catch(() => {});
    if (secondVideoRef.current) secondVideoRef.current.play().catch(() => {});
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: "250vh" }}
    >
      {/* Sticky full-screen video container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* First video */}
        <video
          ref={firstVideoRef}
          src="/33103-395456671.mp4"
          muted
          playsInline
          preload="auto"
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500"
          style={{
            opacity: showSecond ? 0 : 1,
            pointerEvents: "none",
          }}
        />

        {/* Second video */}
        <video
          ref={secondVideoRef}
          src="/video.mp4"
          muted
          playsInline
          loop
          preload="auto"
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500"
          style={{
            opacity: showSecond ? 1 : 0,
            pointerEvents: "none",
          }}
        />

        {/* Overlay Text */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-500">
          {!showSecond ? (
            <h1 className="text-white text-[32px] text-center font-aeonik-medium leading-[1.3] px-4">
              Everyone <br /> Connect, explore, and enjoy a space made for you.
            </h1>
          ) : (
            <h1 className="text-white text-[32px] text-center font-aeonik-medium leading-[1.3] px-4">
              Express, engage, and grow your audience with ease.
            </h1>
          )}
        </div>
      </div>

  
    </section>
  );
};

export default Section2;




