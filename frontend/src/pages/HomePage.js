import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Marquee from 'react-fast-marquee';
import { 
  BookOpen, 
  Award, 
  Briefcase, 
  Globe, 
  ArrowRight,
  Star,
  CheckCircle,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  
  useEffect(() => {
    fetchCourses();
  }, []);
  
  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API}/courses`);
      setCourses(response.data.courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };
  
  const certifications = [
    'CISA', 'CISM', 'CRISC', 'CGEIT', 'PMI', 'ITIL', 'PRINCE2', 
    'AWS', 'AZURE', 'GOOGLE CLOUD', 'COMPTIA', 'CISCO', 'SAP',
    'VMWARE', 'TOGAF', 'TERRAFORM', 'MULESOFT', 'ORACLE', 'SNOWFLAKE',
    'AGILE SCRUM', 'ISTQB', 'SAFE', 'ISO LEAD AUDITOR', 'CEH', 'SALESFORCE'
  ];
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 hero-gradient overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
                PROFESSIONAL IT TRAINING
              </div>
              <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase leading-[0.95] mb-6">
                TRANSFORM YOUR CAREER WITH PROFESSIONAL TRAINING
              </h1>
              <p className="text-lg md:text-xl text-zinc-700 leading-relaxed mb-8 max-w-xl">
                Master in-demand software skills with expert-led courses, global certifications, and dedicated placement support.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/trainings"
                  data-testid="hero-explore-courses-button"
                  className="bg-brand text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button inline-flex items-center gap-2"
                >
                  EXPLORE COURSES
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  data-testid="hero-book-demo-button"
                  className="bg-white text-zinc-900 px-8 py-4 font-bold text-sm tracking-tight border border-zinc-900 hover:bg-zinc-50 transition-colors inline-flex items-center gap-2"
                >
                  BOOK FREE DEMO
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-zinc-300">
                <div>
                  <div className="font-heading font-extrabold text-3xl text-brand">5000+</div>
                  <div className="text-sm text-zinc-600 mt-1">Students Trained</div>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-3xl text-brand">98%</div>
                  <div className="text-sm text-zinc-600 mt-1">Success Rate</div>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-3xl text-brand">50+</div>
                  <div className="text-sm text-zinc-600 mt-1">Certifications</div>
                </div>
              </div>
            </motion.div>
            
            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/d5425c02-fe90-4984-bde4-79e58f6e728a/images/5b790bb4d704c074bc9319f713d35d49550be1ffde4cc040c0dbc1639bac8637.png"
                  alt="Professional Training"
                  className="w-full h-auto border border-zinc-200"
                />
                <div className="absolute -bottom-6 -left-6 bg-brand text-white p-6 border border-black">
                  <div className="font-heading font-extrabold text-2xl">9+</div>
                  <div className="text-sm">Expert Courses</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Courses Section */}
      <section className="py-24 md:py-32 bg-white" id="courses">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              OUR COURSES
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
              Industry-Leading Training Programs
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              Choose from our comprehensive range of courses designed by industry experts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200" data-testid="courses-grid">
            {courses.map((course, index) => (
              <motion.div
                key={course.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link
                  to={`/trainings/${course.slug}`}
                  data-testid={`course-card-${course.slug}`}
                  className="block bg-white border border-zinc-200 p-8 h-full course-card"
                >
                  <div className="flex items-start justify-between mb-4">
                    <BookOpen className="w-8 h-8 text-brand" />
                    <div className="flex items-center gap-1 bg-zinc-100 px-3 py-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-mono text-xs font-semibold">{course.demand_rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-heading font-bold text-xl mb-2">{course.title}</h3>
                  <p className="text-sm text-zinc-600 mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-mono text-zinc-500">DURATION</span>
                      <span className="font-semibold">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-mono text-zinc-500">FEES</span>
                      <span className="font-bold text-brand">{course.fees}</span>
                    </div>
                  </div>
                  
                  {/* Demand Bar */}
                  <div className="relative h-1 bg-zinc-100 overflow-hidden">
                    <div 
                      className="demand-bar absolute top-0 left-0 h-full"
                      style={{ width: `${(course.demand_rating / 5) * 100}%` }}
                    />
                  </div>
                  
                  <div className="mt-4 flex items-center gap-2 text-brand font-semibold text-sm">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/trainings"
              data-testid="view-all-courses-button"
              className="inline-block bg-zinc-900 text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-zinc-900 hover:bg-white hover:text-zinc-900 transition-all"
            >
              VIEW ALL COURSES
            </Link>
          </div>
        </div>
      </section>
      
      {/* Certifications Marquee */}
      <section className="py-20 bg-zinc-950 overflow-hidden" data-testid="certifications-section">
        <div className="mb-8 text-center">
          <h2 className="font-heading font-extrabold text-3xl text-white mb-2">
            GLOBAL CERTIFICATIONS
          </h2>
          <p className="text-zinc-400">Industry-recognized certifications with 100% success guarantee</p>
        </div>
        
        <Marquee gradient={false} speed={50} className="py-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="mx-6 px-8 py-4 border border-zinc-700 bg-zinc-900 font-mono font-semibold text-white tracking-wider"
            >
              {cert}
            </div>
          ))}
        </Marquee>
        
        <div className="text-center mt-8">
          <Link
            to="/certifications"
            data-testid="view-certifications-button"
            className="inline-block bg-white text-zinc-900 px-8 py-4 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            VIEW ALL CERTIFICATIONS
          </Link>
        </div>
      </section>
      
      {/* Placement Assistance */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1758518730162-09a142505bfd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGludGVydmlld3xlbnwwfHx8fDE3NzU1Njg2Nzh8MA&ixlib=rb-4.1.0&q=85"
                alt="Placement Assistance"
                className="w-full h-auto border border-zinc-200"
              />
            </div>
            
            <div>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
                PLACEMENT SUPPORT
              </div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl tracking-tight mb-6">
                100% Placement Assistance
              </h2>
              <p className="text-zinc-700 text-lg mb-8">
                We don't just train you, we prepare you for success with comprehensive placement support.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Resume Editing & Optimization',
                  'Mock Interviews with Industry Experts',
                  'LinkedIn Profile Building',
                  'Direct Industry References',
                  'Job Portal Assistance',
                  'Interview Preparation Workshops'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link
                to="/placement"
                data-testid="placement-learn-more-button"
                className="inline-block bg-brand text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Immigrations */}
      <section className="py-24 bg-zinc-100">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
                GLOBAL OPPORTUNITIES
              </div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl tracking-tight mb-6">
                Student Immigration Support
              </h2>
              <p className="text-zinc-700 text-lg mb-6">
                We support student immigrations to countries worldwide and have partnerships with numerous universities globally.
              </p>
              <p className="text-zinc-600 mb-8">
                Our immigration consultants guide you through visa applications, university admissions, and settlement processes for destinations including USA, UK, Canada, Australia, Germany, and more.
              </p>
              
              <Link
                to="/immigrations"
                data-testid="immigration-learn-more-button"
                className="inline-block bg-zinc-900 text-white px-8 py-4 font-bold text-sm tracking-tight border border-transparent hover:border-zinc-900 hover:bg-white hover:text-zinc-900 transition-all inline-flex items-center gap-2"
              >
                <Globe className="w-5 h-5" />
                EXPLORE IMMIGRATION SERVICES
              </Link>
            </div>
            
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHxzdHVkZW50cyUyMGNvZGluZyUyMG1vZGVybiUyMG9mZmljZXxlbnwwfHx8fDE3NzU1Njg2Nzd8MA&ixlib=rb-4.1.0&q=85"
                alt="Student Immigration"
                className="w-full h-auto border border-zinc-200"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl tracking-tighter uppercase mb-6">
            READY TO START YOUR JOURNEY?
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-blue-100">
            Join thousands of successful professionals who transformed their careers with VNS Talent Hub
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              data-testid="cta-contact-button"
              className="bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors inline-flex items-center gap-2"
            >
              <Briefcase className="w-5 h-5" />
              GET STARTED TODAY
            </Link>
            <Link
              to="/interview-prep"
              data-testid="cta-interview-prep-button"
              className="bg-transparent text-white px-10 py-5 font-bold text-sm tracking-tight border-2 border-white hover:bg-white hover:text-brand transition-all inline-flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              INTERVIEW PREPARATION
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
