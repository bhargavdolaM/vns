import React from 'react';
import { FileText, Users, Linkedin, Briefcase, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const PlacementPage = () => {
  const services = [
    {
      icon: FileText,
      title: "Resume Editing & Optimization",
      desc: "Professional resume writing and formatting to highlight your strengths",
      features: [
        "ATS-friendly format",
        "Industry-specific keywords",
        "Achievement-focused content",
        "Multiple format options"
      ]
    },
    {
      icon: Users,
      title: "Mock Interviews",
      desc: "Practice with industry experts to build confidence and skills",
      features: [
        "Technical interview prep",
        "HR round simulation",
        "Detailed feedback",
        "Multiple practice sessions"
      ]
    },
    {
      icon: Linkedin,
      title: "LinkedIn Optimization",
      desc: "Build a strong professional presence on LinkedIn",
      features: [
        "Profile optimization",
        "Content strategy",
        "Networking guidance",
        "Recruiter visibility tips"
      ]
    },
    {
      icon: Briefcase,
      title: "Industry References",
      desc: "Connect with our extensive network of industry professionals",
      features: [
        "Direct referrals",
        "Company connections",
        "Placement drives",
        "Job opportunities"
      ]
    }
  ];
  
  const stats = [
    { number: "95%", label: "Placement Rate" },
    { number: "500+", label: "Partner Companies" },
    { number: "3000+", label: "Students Placed" },
    { number: "₹8 LPA", label: "Average Package" }
  ];
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              CAREER SUPPORT SERVICES
            </div>
            <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
              100% PLACEMENT ASSISTANCE
            </h1>
            <p className="text-xl text-zinc-700 leading-relaxed mb-8">
              We don't just train you, we prepare you for success with comprehensive placement support and career guidance.
            </p>
            <a
              href="/contact"
              data-testid="placement-get-started-button"
              className="inline-block bg-brand text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button"
            >
              GET STARTED TODAY
            </a>
          </div>
        </div>
      </section>
      
      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border border-zinc-200 p-8 text-center"
              >
                <div className="font-heading font-extrabold text-4xl text-brand mb-2">{stat.number}</div>
                <div className="text-sm text-zinc-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl mb-4">Our Placement Services</h2>
            <p className="text-zinc-600">Comprehensive support to help you land your dream job</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8" data-testid="placement-services">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border border-zinc-200 bg-white p-8"
              >
                <div className="w-14 h-14 bg-brand flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">{service.title}</h3>
                <p className="text-zinc-600 mb-6">{service.desc}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-brand flex-shrink-0" />
                      <span className="text-sm text-zinc-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Process */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl mb-4 text-center">Placement Process</h2>
            <p className="text-zinc-600 text-center mb-12">Our step-by-step approach to your career success</p>
            
            <div className="space-y-6">
              {[
                { title: "Profile Assessment", desc: "Evaluate your skills, strengths, and career goals" },
                { title: "Resume Building", desc: "Create a professional, ATS-friendly resume" },
                { title: "Interview Preparation", desc: "Mock interviews and feedback sessions" },
                { title: "Job Matching", desc: "Connect you with relevant opportunities" },
                { title: "Application Support", desc: "Help with job applications and follow-ups" },
                { title: "Offer Negotiation", desc: "Guidance on salary and package negotiation" }
              ].map((step, index) => (
                <div key={index} className="flex gap-6 items-start border border-zinc-200 p-6 bg-white">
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
      
      {/* Testimonial Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="font-heading font-extrabold text-3xl mb-12 text-center">Success Stories</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rajesh Kumar", role: "Data Analyst at TCS", quote: "VNS Talent Hub's placement support helped me land my dream job. The mock interviews were invaluable!" },
              { name: "Priya Sharma", role: "Cyber Security Engineer", quote: "The LinkedIn optimization and resume editing made a huge difference in my job search." },
              { name: "Amit Patel", role: "AWS Cloud Engineer", quote: "Direct industry references and placement drives connected me with top companies." }
            ].map((testimonial, index) => (
              <div key={index} className="border border-zinc-200 bg-white p-8">
                <p className="text-zinc-600 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-zinc-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-heading font-extrabold text-4xl mb-6">
            LAUNCH YOUR DREAM CAREER
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Let our placement team guide you to success
          </p>
          <a
            href="/contact"
            data-testid="placement-cta-button"
            className="inline-block bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            CONTACT PLACEMENT TEAM
          </a>
        </div>
      </section>
    </div>
  );
};

export default PlacementPage;