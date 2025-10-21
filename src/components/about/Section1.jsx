// import React from "react";

// const Section1 = () => {
//   return (
//     <div className="flex px-[240px]">
//       <div className="w-1/2  text-[#1A1A1A]">
//         <h1 className="text-[64px] font-aeonik-bold leading-[120%] pt-[169px]">
//           Inspiring moments. <br />
//           Empowering creators. <br />
//           Uniting people.
//         </h1>
//         <h2 className="text-[24px] pt-[14px]">
//           Pintree brings connections, entertainment, creativity, and visibility
//           together—helping everyone share, grow, and be seen.
//         </h2>
//         <p className="text-[24px] font-aeonik-medium pt-[37px]">
//             Get th Pintree App
//         </p>
//         <div className="flex gap-2 pt-[18px]">
//             <img src="/appStore.svg" alt="" />
//             <img src="/playStore.svg" alt="" />

//         </div>
//       </div>
//       <div className="w-1/2 flex justify-center items-center pt-[59px] pb-[97px] ">
//       <div className="w-[360px] h-[640px] flex justify-center items-center border border-[#B4B4B4] rounded-[32px] bg-[#F2F2F2]">
//         <div className="w-[269px] h-[454px] bg-amber-300 rounded-[24px] overflow-hidden overflow-y-scroll">
// <img src="/feed.png" alt="" />
//         </div>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default Section1;




// "use client";
// import React, { useRef, useState, useEffect } from "react";

// const Section3 = () => {
//   const bannerRef = useRef(null);
//   const feedRef = useRef(null);
//   const [feedScroll, setFeedScroll] = useState(0);

//   // Feed items defined here (inside the same page)
//   const feedItems = [
//     { img: "/feed.png" },
   
//   ];

//   const handleWheel = (e) => {
//     e.preventDefault(); // prevent default page scroll initially
//     const feedEl = feedRef.current;
//     if (!feedEl) return;

//     const frameHeight = 800; // phone frame height
//     const feedHeight = feedEl.scrollHeight;
//     let delta = e.deltaY; // scroll amount
//     let newScroll = feedScroll + delta;

//     // constrain scroll between 0 and max
//     const maxScroll = feedHeight - frameHeight;
//     if (newScroll < 0) newScroll = 0;
//     if (newScroll > maxScroll) newScroll = maxScroll;
//     setFeedScroll(newScroll);

//     // If at top or bottom, allow normal page scroll
//     if (newScroll >= maxScroll || newScroll <= 0) {
//       window.scrollBy({ top: delta, behavior: "smooth" });
//     }
//   };

//   useEffect(() => {
//     const banner = bannerRef.current;
//     if (!banner) return;
//     banner.addEventListener("wheel", handleWheel, { passive: false });
//     return () => banner.removeEventListener("wheel", handleWheel);
//   }, [feedScroll]);

//   return (
//     <div className="banner-container " ref={bannerRef}>
//       {/* Left Text Section */}
//         <div className="w-1/2 text-[#1A1A1A]">
//         <h1 className="text-[64px] font-aeonik-bold leading-[120%]">
//           Inspiring moments. <br />
//           Empowering creators. <br />
//           Uniting people.
//         </h1>
//         <h2 className="text-[24px] pt-[14px]">
//           Pintree brings connections, entertainment, creativity, and visibility
//           together—helping everyone share, grow, and be seen.
//         </h2>
//         <p className="text-[24px] font-aeonik-medium pt-[37px]">
//           Get the Pintree App
//         </p>
//         <div className="flex gap-2 pt-[18px]">
//           <img src="/appStore.svg" alt="App Store" />
//           <img src="/playStore.svg" alt="Play Store" />
//         </div>
//       </div>

//       {/* Right Phone Frame */}
//     <div className="w-1/2 flex justify-center items-center">
//         <div className="phone-frame">
//         <div
//           className="feed-container"
//           ref={feedRef}
//           style={{
//             transform: `translateY(-${feedScroll}px)`,
//             transition: "transform 0.1s linear",
//           }}
//         >
//           {feedItems.map((item, idx) => (
//             <div key={idx} className="feed-item">
//               <img src={item.img} alt={`feed-${idx}`} />
//             </div>
//           ))}
//         </div>
//       </div>
// {/* 
//       <div
//   className="w-[360px] h-[640px] border border-[#B4B4B4] rounded-[32px] bg-[#F2F2F2] flex justify-center items-center"
// >
//   <div className="w-[269px] h-[454px] bg-white rounded-[24px] overflow-hidden relative">
//     <div
//       className="absolute top-0 left-0 w-full"
//       ref={feedRef}
//       style={{
//         transform: `translateY(-${feedScroll}px)`,
//         transition: "transform 0.1s linear",
//       }}
//     >
//       {feedItems.map((item, idx) => (
//         <div key={idx} className="feed-item">
//           <img src={item.img} alt={`feed-${idx}`} className="w-full" />
//         </div>
//       ))}
//     </div>
//   </div>
// </div> */}
//     </div>

//     </div>
//   );
// };

// export default Section3;






"use client";
import React, { useRef, useState, useEffect } from "react";

const Section3 = () => {
  const bannerRef = useRef(null);
  const feedRef = useRef(null);
  const [feedScroll, setFeedScroll] = useState(0);

  // Feed items defined inside the same page
  const feedItems = [
    { img: "/feed.png" },
    
  ];

  const handleWheel = (e) => {
    e.preventDefault(); // prevent default page scroll
    const feedEl = feedRef.current;
    if (!feedEl) return;

    const frameHeight = 454; // visible phone height
    const feedHeight = feedEl.scrollHeight;
    let delta = e.deltaY;
    let newScroll = feedScroll + delta;

    const maxScroll = feedHeight - frameHeight;
    if (newScroll < 0) newScroll = 0;
    if (newScroll > maxScroll) newScroll = maxScroll;
    setFeedScroll(newScroll);

    // Allow page scroll when top or bottom reached
    if (newScroll === 0 || newScroll === maxScroll) {
      window.scrollBy({ top: delta, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    banner.addEventListener("wheel", handleWheel, { passive: false });
    return () => banner.removeEventListener("wheel", handleWheel);
  }, [feedScroll]);

  return (
    <div className="flex px-[240px]" ref={bannerRef}>
      {/* Left Text Section */}
      <div className="w-1/2 text-[#1A1A1A]">
        <h1 className="text-[64px] font-aeonik-bold leading-[120%] pt-[169px]">
          Inspiring moments. <br />
          Empowering creators. <br />
          Uniting people.
        </h1>
        <h2 className="text-[24px] pt-[14px]">
          Pintree brings connections, entertainment, creativity, and visibility
          together—helping everyone share, grow, and be seen.
        </h2>
        <p className="text-[24px] font-aeonik-medium pt-[37px]">
          Get the Pintree App
        </p>
        <div className="flex gap-2 pt-[18px]">
          <img src="/appStore.svg" alt="App Store" />
          <img src="/playStore.svg" alt="Play Store" />
        </div>
      </div>

      {/* Right Phone Frame Section */}
      <div className="w-1/2 flex justify-center items-center pt-[59px] pb-[97px]">
        <div className="w-[360px] h-[640px] border border-[#B4B4B4] rounded-[32px] bg-[#F2F2F2] flex justify-center items-center">
          <div className="w-[269px] h-[454px] bg-white rounded-[24px] overflow-hidden relative">
            <div
              className="absolute top-0 left-0 w-full"
              ref={feedRef}
              style={{
                transform: `translateY(-${feedScroll}px)`,
                transition: "transform 0.1s linear",
              }}
            >
              {feedItems.map((item, idx) => (
                <div key={idx} className="feed-item">
                  <img src={item.img} alt={`feed-${idx}`} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section3;
