"use client";
import { useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Quote } from "lucide-react";

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { dict } = useLanguage();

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
    <section id="testimonials" className="py-16" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center animate-on-scroll mb-12">{dict.testimonials.title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.testimonials.items.map((testimonial: any, index: number) => (
            <Card key={index} className="animate-on-scroll border border-gray-200 dark:border-gray-800 hover:border-brand-purple dark:hover:border-primary transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-4 right-4 text-muted-foreground/20">
                <Quote size={40} />
              </div>
              <CardContent className="pt-10 flex-grow">
                <p className="text-muted-foreground dark:text-muted-foreground italic relative z-10 whitespace-pre-line text-sm text-justify leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </CardContent>
              <CardHeader className="pt-5 border-t border-border/50 min-h-[100px] flex flex-col justify-center">
                <CardTitle className="text-lg font-bold">{testimonial.name}</CardTitle>
                <CardDescription className="text-xs text-brand-purple dark:text-primary mt-1 line-clamp-2">
                  {testimonial.title}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
