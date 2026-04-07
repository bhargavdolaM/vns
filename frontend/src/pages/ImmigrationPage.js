import React from 'react';
import { Globe, Plane, GraduationCap, FileCheck, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const ImmigrationPage = () => {
  const countries = [
    { name: "United States", icon: "🇺🇸" },
    { name: "United Kingdom", icon: "🇬🇧" },
    { name: "Canada", icon: "🇨🇦" },
    { name: "Australia", icon: "🇦🇺" },
    { name: "Germany", icon: "🇩🇪" },
    { name: "New Zealand", icon: "🇳🇿" },
  ];
  
  const services = [
    {
      icon: FileCheck,
      title: "Visa Application Support",
      desc: "Complete guidance through visa application process"
    },
    {
      icon: GraduationCap,
      title: "University Selection",
      desc: "Help you choose the right university for your goals"
    },
    {
      icon: Plane,
      title: "Pre-Departure Briefing",
      desc: "Prepare you for life in your destination country"
    },
    {
      icon: Users,
      title: "Document Preparation",
      desc: "Assist with all required documentation"
    }
  ];
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
                GLOBAL EDUCATION OPPORTUNITIES
              </div>
              <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
                STUDENT IMMIGRATION SUPPORT
              </h1>
              <p className="text-xl text-zinc-700 leading-relaxed mb-8">
                We support student immigrations to all countries and have tie-ups with many universities worldwide.
              </p>
              <a
                href="/contact"
                data-testid="immigration-consultation-button"
                className="inline-block bg-brand text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button"
              >
                BOOK FREE CONSULTATION
              </a>
            </div>
            
            <div>
              <img
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHxzdHVkZW50cyUyMGNvZGluZyUyMG1vZGVybiUyMG9mZmljZXxlbnwwfHx8fDE3NzU1Njg2Nzd8MA&ixlib=rb-4.1.0&q=85"
                alt="International Students"
                className="w-full h-auto border border-zinc-200"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Countries */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl mb-4">Study Destinations</h2>
            <p className="text-zinc-600">We help you immigrate to top study destinations worldwide</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6" data-testid="immigration-countries">
            {countries.map((country, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border border-zinc-200 p-6 text-center hover:bg-zinc-50 transition-colors"
                data-testid={`country-${index}`}
              >
                <div className="text-5xl mb-3">{country.icon}</div>
                <div className="font-semibold text-sm">{country.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl mb-4">Our Immigration Services</h2>
            <p className="text-zinc-600">Comprehensive support throughout your immigration journey</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="border border-zinc-200 bg-white p-8 text-center">
                <div className="w-16 h-16 bg-brand mx-auto mb-4 flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-zinc-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Process */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl mb-12 text-center">Immigration Process</h2>
            
            <div className="space-y-6">
              {[
                { title: "Initial Consultation", desc: "Discuss your goals and evaluate options" },
                { title: "University Selection", desc: "Choose the best-fit universities and programs" },
                { title: "Application Preparation", desc: "Prepare all required documents and applications" },
                { title: "Visa Application", desc: "Complete visa application and interview preparation" },
                { title: "Pre-Departure", desc: "Accommodation, travel, and orientation support" },
                { title: "Post-Landing Support", desc: "Continued assistance after arrival" }
              ].map((step, index) => (
                <div key={index} className="flex gap-6 items-start border border-zinc-200 p-6">
                  <div className="w-12 h-12 bg-brand flex items-center justify-center flex-shrink-0">
                    <span className="font-mono font-bold text-white">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                    <p className="text-zinc-600 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <Globe className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-heading font-extrabold text-4xl mb-6">
            START YOUR GLOBAL EDUCATION JOURNEY
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Let our experienced consultants guide you through every step
          </p>
          <a
            href="/contact"
            data-testid="immigration-cta-button"
            className="inline-block bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            SCHEDULE CONSULTATION
          </a>
        </div>
      </section>
    </div>
  );
};

export default ImmigrationPage;