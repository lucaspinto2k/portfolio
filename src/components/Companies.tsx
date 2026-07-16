"use client";
import { useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const additionalLogos = [
  "/images/companies/microsoft.png",
  "/images/companies/oip-1.webp",
  "/images/companies/oip.webp",
  "/images/companies/r.png",
  "/images/companies/baixados-1.webp",
  "/images/companies/baixados-2.webp",
  "/images/companies/baixados-3.webp",
  "/images/companies/baixados-4.webp",
  "/images/companies/baixados-5.webp",
  "/images/companies/baixados.webp"
];

const Companies = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { dict } = useLanguage();
  
  const experienceLogos = dict.experience.jobs.map(job => job.logo);
  const allLogos = [...experienceLogos, ...additionalLogos];

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const sectionTop = sectionRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.75) {
          const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
          elements.forEach((el) => {
            el.classList.add('animated');
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="companies" className="py-12 bg-muted/30" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 animate-on-scroll">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-orange mb-1">
            {/* The user's screenshot shows orange text for the title */}
            {dict.companies.title}
          </h2>
          <p className="text-muted-foreground text-sm">
            {dict.companies.subtitle}
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 max-w-5xl mx-auto animate-on-scroll">
          {allLogos.map((logo, index) => (
            <div 
              key={index} 
              className="w-28 h-14 md:w-36 md:h-20 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 bg-white dark:bg-gray-900 rounded-lg p-3 shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <img 
                src={logo} 
                alt={`Company ${index + 1}`} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;
