"use client";

import React from "react";
import Image from "next/image";

const logos = [
  { alt: "NiRA — Nigeria Internet Registration Association", src: "/logos/nira.svg", width: 133, height: 46 },
  { alt: "ZACR — ZA Central Registry", src: "/logos/zacr.svg", width: 83, height: 46 },
  { alt: ".Africa Registry", src: "/logos/dotafrica.svg", width: 100, height: 55 },
  { alt: "CentralNic Registry", src: "/logos/centralnic.svg", width: 183, height: 96 },
  { alt: ".LA Registry", src: "/logos/dotla.svg", width: 35, height: 47 },
  { alt: ".PH Registry", src: "/logos/dotph.svg", width: 52, height: 40 },
  { alt: ".PW Registry", src: "/logos/dotpw.svg", width: 66, height: 36 },
  { alt: ".UG Registry", src: "/logos/dotug.svg", width: 72, height: 26 },
  { alt: "NIXI — National Internet Exchange of India", src: "/logos/nixi.svg", width: 81, height: 32 },
];

const Accreditations: React.FC = () => {
  return (
    <section className="w-full bg-[var(--color-surface)] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-primary)] mb-2">
            Accreditations
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            Accredited with Leading Domain Registries
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            We are an accredited registrar with the following international and regional domain name authorities.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8">
          {logos.map((logo, idx) => (
            <Image
              key={idx}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accreditations;
