// src/components/Header.jsx
import "./index.css";
// import logo from "../public/assets/logo.jpg"
import { useState } from "react";
export default function Header() {
  const [activeIndex, setActiveIndex] = useState(null);
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Campaigns", href: "#campaigns" },
    { name: "Our Work", href: "#work" },
    { name: "Statistics", href: "#statistics" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-dark text-white shadow-md">
      {" "}
      <div className="container mx-auto flex justify-between items-center px-2 py-2">
        {" "}
        <div className="flex items-center gap-2">
          {/* <img
            src=
            // "/assets/logo.jpg"
            alt=".."
            className="h-14 w-auto object-contain"
          /> */}
          <span className="font-bold text-lg text-honey tracking-wide">
            {" "}
            MarBee{" "}
          </span>
        </div>{" "}
        {/* Navigation */}
        <nav className="flex gap-4">
          {" "}
          {navLinks.map((link, index) => (
            <button
              key={link.name}
              onClick={() => setActiveIndex(index)}
              className="group relative w-24 h-24 flex items-center justify-center text-white font-semibold text-center clip-hex overflow-hidden"
            >
              {/* التعبئة العسلية المتدرجة */}
              <span
                className={`
                    absolute bottom-0 left-0 w-full transition-all duration-500
                    bg-honey-gradient
                    ${
                      activeIndex === index ? "h-full" : "h-0 group-hover:h-3/4"
                    }
                  `}
              />
              <span className="relative z-10">{link.name}</span>{" "}
            </button>
          ))}{" "}
        </nav>{" "}
        {/* CTA button */}
        <a
          href="#contact"
          className="bg-honey text-dark font-semibold px-5 py-2 rounded-full hover:scale-105 transition-transform"
        >
          Get a Quote{" "}
        </a>{" "}
      </div>{" "}
    </header>
  );
}
