import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Download, 
  Clock, 
  DollarSign, 
  User, 
  Calendar, 
  Award,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CourseDetailPage = () => {
  const { courseSlug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  
  useEffect(() => {
    fetchCourse();
  }, [courseSlug]);
  
  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API}/courses/${courseSlug}`);
      setCourse(response.data);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDownloadPDF = () => {
    window.open(`${API}/courses/${courseSlug}/pdf`, '_blank');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-brand">LOADING COURSE...</div>
        </div>
      </div>
    );
  }
  
  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-2xl mb-4">Course Not Found</h2>
          <Link to="/trainings" className="text-brand underline">Back to Trainings</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <Link 
            to="/trainings" 
            className="inline-flex items-center gap-2 text-zinc-600 hover:text-brand mb-8"
            data-testid="back-to-trainings-link"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Trainings
          </Link>
          
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
                PROFESSIONAL TRAINING
              </div>
              <h1 className="font-heading font-black text-5xl tracking-tighter uppercase mb-6">
                {course.title}
              </h1>
              <p className="text-xl text-zinc-700 leading-relaxed mb-8">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleDownloadPDF}
                  data-testid="download-syllabus-button"
                  className="bg-brand text-white px-6 py-3 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button inline-flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  DOWNLOAD SYLLABUS PDF
                </button>
                <button
                  onClick={() => setShowBookingForm(true)}
                  data-testid="book-demo-class-button"
                  className="bg-white text-zinc-900 px-6 py-3 font-bold text-sm tracking-tight border border-zinc-900 hover:bg-zinc-50 transition-colors inline-flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  BOOK DEMO CLASS
                </button>
              </div>
            </div>
            
            {/* Info Card */}
            <div className="border border-zinc-200 p-8 bg-white h-fit sticky top-24">
              <h3 className="font-heading font-bold text-xl mb-6">Course Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-4 border-b border-zinc-200">
                  <Clock className="w-5 h-5 text-brand mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-zinc-500 mb-1">DURATION</div>
                    <div className="font-bold">{course.duration}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 pb-4 border-b border-zinc-200">
                  <DollarSign className="w-5 h-5 text-brand mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-zinc-500 mb-1">FEES</div>
                    <div className="font-bold text-brand text-xl">{course.fees}</div>
                    <div className="text-xs text-zinc-500 mt-1">Installment options available</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 pb-4 border-b border-zinc-200">
                  <Award className="w-5 h-5 text-brand mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-zinc-500 mb-1">CERTIFICATION</div>
                    <div className="font-semibold">Industry Recognized</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-brand mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-zinc-500 mb-1">TRAINING MODE</div>
                    <div className="font-semibold">Online & Offline</div>
                  </div>
                </div>
              </div>
              
              <Link
                to="/contact"
                className="mt-6 block w-full bg-zinc-900 text-white text-center px-6 py-4 font-bold text-sm tracking-tight hover:bg-zinc-800 transition-colors"
                data-testid="enroll-now-button"
              >
                ENROLL NOW
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Curriculum */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-heading font-extrabold text-3xl mb-2">Course Curriculum</h2>
            <p className="text-zinc-600 mb-8">30 comprehensive sessions covering everything you need to master {course.title}</p>
            
            <Accordion type="single" collapsible className="border border-zinc-200">
              {course.curriculum && course.curriculum.map((topic, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-zinc-200 last:border-b-0">
                  <AccordionTrigger 
                    className="px-6 py-4 hover:bg-zinc-50 font-semibold text-left"
                    data-testid={`curriculum-item-${index}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-brand font-bold min-w-[3rem]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{topic}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 bg-zinc-50">
                    <p className="text-zinc-600">Detailed coverage of {topic.toLowerCase()} with hands-on exercises and real-world examples.</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
      
      {/* Trainer Profile */}
      <section className="py-16 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-heading font-extrabold text-3xl mb-8">Meet Your Trainer</h2>
            
            <div className="border border-zinc-200 bg-white p-8">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-brand flex items-center justify-center text-white font-heading text-3xl font-bold flex-shrink-0">
                  VNS
                </div>
                <div>
                  <h3 className="font-heading font-bold text-2xl mb-2">Industry Expert Trainer</h3>
                  <p className="text-zinc-600 mb-4">
                    Our {course.title} course is taught by seasoned professionals with 10+ years of industry experience.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-brand" />
                      <span className="text-sm">10+ years industry experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-brand" />
                      <span className="text-sm">Industry-certified professional</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-brand" />
                      <span className="text-sm">1000+ students trained successfully</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-heading font-extrabold text-4xl mb-6">
            READY TO TRANSFORM YOUR CAREER?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Join hundreds of successful professionals who mastered {course.title} with VNS Talent Hub
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              data-testid="cta-enroll-button"
              className="bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
            >
              ENROLL NOW
            </Link>
            <button
              onClick={handleDownloadPDF}
              className="bg-transparent text-white px-10 py-5 font-bold text-sm tracking-tight border-2 border-white hover:bg-white hover:text-brand transition-all inline-flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              DOWNLOAD SYLLABUS
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetailPage;