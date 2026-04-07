import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BookOpen, ArrowRight, Star, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const TrainingsPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchCourses();
  }, []);
  
  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API}/courses`);
      setCourses(response.data.courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-brand">LOADING COURSES...</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              PROFESSIONAL TRAINING PROGRAMS
            </div>
            <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
              OUR COURSES
            </h1>
            <p className="text-xl text-zinc-700 leading-relaxed">
              Expert-led training programs designed to transform your career. Choose from our comprehensive range of industry-aligned courses.
            </p>
          </div>
        </div>
      </section>
      
      {/* Courses Grid */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="trainings-courses-grid">
            {courses.map((course, index) => (
              <motion.div
                key={course.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link
                  to={`/trainings/${course.slug}`}
                  data-testid={`training-course-${course.slug}`}
                  className="block border border-zinc-200 p-8 h-full hover:bg-zinc-50 transition-all group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-brand flex items-center justify-center">
                      <BookOpen className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-1.5">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-mono text-sm font-bold text-amber-900">{course.demand_rating}</span>
                      <span className="font-mono text-xs text-amber-700 ml-1">DEMAND</span>
                    </div>
                  </div>
                  
                  <h2 className="font-heading font-extrabold text-3xl mb-3 group-hover:text-brand transition-colors">
                    {course.title}
                  </h2>
                  
                  <p className="text-zinc-600 text-base mb-6 leading-relaxed">
                    {course.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="border border-zinc-200 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-brand" />
                        <span className="font-mono text-xs text-zinc-500 tracking-wider">DURATION</span>
                      </div>
                      <div className="font-bold text-zinc-900">{course.duration}</div>
                    </div>
                    <div className="border border-zinc-200 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-brand" />
                        <span className="font-mono text-xs text-zinc-500 tracking-wider">FEES</span>
                      </div>
                      <div className="font-bold text-brand">{course.fees}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-brand font-bold">
                    VIEW COURSE DETAILS
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-zinc-900 text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-heading font-extrabold text-4xl mb-4">
            CAN'T DECIDE WHICH COURSE IS RIGHT FOR YOU?
          </h2>
          <p className="text-zinc-300 text-lg mb-8 max-w-2xl mx-auto">
            Book a free consultation with our career counselors to find the perfect course for your goals.
          </p>
          <Link
            to="/contact"
            data-testid="trainings-consultation-button"
            className="inline-block bg-white text-zinc-900 px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            BOOK FREE CONSULTATION
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TrainingsPage;