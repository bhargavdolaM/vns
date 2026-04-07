import React from 'react';
import { Award, CheckCircle, FileText, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const CertificationsPage = () => {
  const certificationCategories = [
    {
      category: "Information Security",
      certs: ["CISA", "CISM", "CRISC", "CGEIT", "CEH v13"]
    },
    {
      category: "Project Management",
      certs: ["PMI - All Certifications", "PRINCE2 Foundation", "PRINCE2 Practitioner", "Agile Scrum Master"]
    },
    {
      category: "Cloud Computing",
      certs: ["AWS Certification", "Microsoft Azure", "Google Cloud"]
    },
    {
      category: "Networking & Infrastructure",
      certs: ["CompTIA", "Cisco", "VMware"]
    },
    {
      category: "Enterprise Software",
      certs: ["SAP", "Oracle", "Salesforce", "MuleSoft"]
    },
    {
      category: "IT Service Management",
      certs: ["ITIL", "ISO Lead Auditor"]
    },
    {
      category: "Architecture & DevOps",
      certs: ["TOGAF", "Terraform"]
    },
    {
      category: "Data & Analytics",
      certs: ["Snowflake"]
    },
    {
      category: "Quality Assurance",
      certs: ["ISTQB"]
    },
    {
      category: "Agile Frameworks",
      certs: ["SAFe"]
    }
  ];
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              GLOBAL IT CERTIFICATIONS
            </div>
            <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
              ACHIEVE GLOBAL RECOGNITION
            </h1>
            <p className="text-xl text-zinc-700 leading-relaxed mb-8">
              We provide industry-leading training & certification programs with a 100% success guarantee in your first attempt.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border border-zinc-200 bg-white p-6">
                <div className="font-heading font-extrabold text-3xl text-brand mb-2">50+</div>
                <div className="text-sm text-zinc-600">Certification Programs</div>
              </div>
              <div className="border border-zinc-200 bg-white p-6">
                <div className="font-heading font-extrabold text-3xl text-brand mb-2">100%</div>
                <div className="text-sm text-zinc-600">First Attempt Success</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Certifications Grid */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-heading font-extrabold text-3xl mb-4">Available Certifications</h2>
            <p className="text-zinc-600">Industry-recognized certifications across multiple domains</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="certifications-grid">
            {certificationCategories.map((cat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="border border-zinc-200 p-6 hover:bg-zinc-50 transition-colors"
                data-testid={`certification-category-${index}`}
              >
                <div className="w-12 h-12 bg-brand flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-4">{cat.category}</h3>
                <ul className="space-y-2">
                  {cat.certs.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-zinc-700">{cert}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Certification Process */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl mb-4 text-center">Certification Process</h2>
            <p className="text-zinc-600 text-center mb-12">Our structured approach ensures your success</p>
            
            <div className="space-y-6">
              {[
                { step: "01", title: "Initial Assessment", desc: "Evaluate your current knowledge and identify gaps" },
                { step: "02", title: "Structured Training", desc: "Comprehensive training with expert instructors" },
                { step: "03", title: "Practice & Mock Tests", desc: "Regular assessments and mock exams" },
                { step: "04", title: "Exam Registration", desc: "We guide you through the registration process" },
                { step: "05", title: "Final Preparation", desc: "Last-minute tips and strategies for success" },
                { step: "06", title: "Certification Achievement", desc: "Pass on your first attempt with our guidance" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex gap-6 items-start border border-zinc-200 bg-white p-6"
                  data-testid={`certification-step-${index}`}
                >
                  <div className="w-16 h-16 bg-brand flex items-center justify-center flex-shrink-0">
                    <span className="font-mono font-bold text-white text-xl">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-2">{item.title}</h3>
                    <p className="text-zinc-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="font-heading font-extrabold text-3xl mb-12 text-center">Why Choose Our Certification Programs?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "100% Success Rate", desc: "Pass on first attempt guaranteed" },
              { icon: FileText, title: "Study Materials", desc: "Comprehensive preparation resources" },
              { icon: Award, title: "Expert Guidance", desc: "Learn from certified professionals" },
              { icon: CheckCircle, title: "Exam Registration", desc: "Complete support for registration" }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-zinc-100 mx-auto mb-4 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-brand" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-heading font-extrabold text-4xl mb-6">
            START YOUR CERTIFICATION JOURNEY
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Get global certification guidance for any software skill
          </p>
          <a
            href="/contact"
            data-testid="certifications-contact-button"
            className="inline-block bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            CONTACT US FOR GUIDANCE
          </a>
        </div>
      </section>
    </div>
  );
};

export default CertificationsPage;