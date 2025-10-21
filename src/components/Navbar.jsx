// import React from "react";
// import { FaArrowRight } from "react-icons/fa6";
// const Navbar = () => {
//   return (
//     <div className=" flex justify-between items-center px-[240px] py-[43px]">
//       <img src="/pintree-logo.svg" alt="" />
//       <div className="flex gap-[57px] text-[#333333] text-[20px]">
//         <h1 className="px-[20px] py-[6px] bg-[#F2F2F2] rounded-[8px]">About</h1>
//         <h1 className="px-[20px] py-[6px]">Newsroom</h1>
//         <h1 className="px-[20px] py-[6px]">Contact</h1>
//       </div>
//       <div className="flex gap-2.5 items-center text-[#333333] text-[20px] font-aeonik-medium">
//         <h1>Professional Account</h1>
//         <FaArrowRight />
//       </div>
//     </div>
//   );
// };

// export default Navbar;



"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";

const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "About" },
    { href: "/newsroom", label: "Newsroom" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="flex justify-between items-center px-[240px] py-[43px]">
      <img src="/pintree-logo.svg" alt="logo" />
      <div className="flex gap-[57px] text-[#333333] text-[20px]">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-[20px] py-[6px] rounded-[8px] transition-colors duration-200 ${
              pathname === link.href
                ? "bg-[#F2F2F2] font-medium"
                : "hover:bg-[#f7f7f7]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex gap-2.5 items-center text-[#333333] text-[20px] font-aeonik-medium cursor-pointer">
        <h1>Professional Account</h1>
        <FaArrowRight />
      </div>
    </div>
  );
};

export default Navbar;
