'use client';

import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Building2, Users, Globe, Award, TrendingUp, Sparkles } from 'lucide-react';

// MNC Company logos data (using high-quality images)
const clients = [
  { name: 'Microsoft', logo: 'https://img.logo.dev/microsoft.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Google', logo: 'https://img.logo.dev/google.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Apple', logo: 'https://img.logo.dev/apple.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Amazon', logo: 'https://img.logo.dev/amazon.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Meta', logo: 'https://img.logo.dev/meta.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Netflix', logo: 'https://img.logo.dev/netflix.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Tesla', logo: 'https://img.logo.dev/tesla.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'IBM', logo: 'https://img.logo.dev/ibm.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Intel', logo: 'https://img.logo.dev/intel.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Oracle', logo: 'https://img.logo.dev/oracle.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Samsung', logo: 'https://img.logo.dev/samsung.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' },
  { name: 'Adobe', logo: 'https://img.logo.dev/adobe.com?token=pk_X-1ZO13ESEOppkJFzKzTRA' }
];

export default function ClientsPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Dissolve-in animation on load
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    logoRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Horizontal scroll animation
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;

    const animate = () => {
      scrollPosition += 0.5;
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      animationId = requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      cancelAnimationFrame(animationId);
    };

    startAnimation();

    scrollContainer.addEventListener('mouseenter', stopAnimation);
    scrollContainer.addEventListener('mouseleave', startAnimation);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer?.removeEventListener('mouseenter', stopAnimation);
      scrollContainer?.removeEventListener('mouseleave', startAnimation);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-emerald-600/5 animate-pulse" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/20 dark:border-blue-800/20 mb-8">
              <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Trusted by Industry Leaders
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-100 dark:via-blue-100 dark:to-slate-100 bg-clip-text text-transparent mb-6 leading-tight">
              Our
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                Clients
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto">
              We're proud to partner with the world's most innovative companies, 
              delivering exceptional solutions that drive success across industries.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Users, label: 'Global Clients', value: '500+' },
            { icon: Globe, label: 'Countries', value: '50+' },
            { icon: Award, label: 'Awards Won', value: '25+' },
            { icon: TrendingUp, label: 'Success Rate', value: '98%' }
          ].map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white mb-4">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Clients Logos Section */}
      <div className="container mx-auto px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Trusted by Industry Giants
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From Fortune 500 companies to innovative startups, our clients span across various industries worldwide.
            </p>
          </div>

          {/* Scrolling Logos Container */}
          <div className="relative overflow-hidden rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-slate-800/20 pointer-events-none z-10" />
            
            <div 
              ref={scrollRef}
              className="flex gap-12 overflow-x-hidden whitespace-nowrap"
              style={{ scrollBehavior: 'smooth' }}
            >
              {/* Duplicate the logos for seamless loop */}
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  ref={(el) => {
                    if (index < clients.length) {
                      logoRefs.current[index] = el;
                    }
                  }}
                  className="flex-shrink-0 opacity-0 transition-all duration-1000 hover:scale-110 cursor-pointer group"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="w-32 h-20 flex items-center justify-center p-4 rounded-lg bg-white dark:bg-slate-800 shadow-md group-hover:shadow-lg transition-all duration-300">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors duration-300">
                      {client.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white mb-8">
                <Sparkles className="h-8 w-8" />
              </div>
              
              <blockquote className="text-2xl lg:text-3xl font-light text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">
                "Working with this team has been transformative for our business. 
                Their innovative solutions and dedication to excellence have exceeded our expectations."
              </blockquote>
              
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Sarah Johnson
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    CEO, TechCorp Global
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help transform your business with innovative solutions.
            </p>
            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors duration-300 shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}