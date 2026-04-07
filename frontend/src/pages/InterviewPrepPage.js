import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { TrendingUp, Briefcase, MessageSquare, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const InterviewPrepPage = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  
  useEffect(() => {
    fetchUpdates();
  }, []);
  
  const fetchUpdates = async () => {
    try {
      const response = await axios.get(`${API}/interview-updates`);
      setUpdates(response.data.updates);
    } catch (error) {
      console.error('Error fetching updates:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const filteredUpdates = filter === 'all' 
    ? updates 
    : updates.filter(u => u.category === filter);
  
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'hiring_drive': return Briefcase;
      case 'interview_questions': return MessageSquare;
      case 'market_trends': return TrendingUp;
      default: return Calendar;
    }
  };
  
  const getCategoryColor = (category) => {
    switch(category) {
      case 'hiring_drive': return 'bg-green-50 border-green-200 text-green-900';
      case 'interview_questions': return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'market_trends': return 'bg-purple-50 border-purple-200 text-purple-900';
      default: return 'bg-zinc-50 border-zinc-200 text-zinc-900';
    }
  };
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              INTERVIEW PREPARATION
            </div>
            <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
              STAY AHEAD IN YOUR CAREER
            </h1>
            <p className="text-xl text-zinc-700 leading-relaxed mb-8">
              Get the latest interview questions, hiring drives, and market trends to stay competitive in the IT job market.
            </p>
          </div>
        </div>
      </section>
      
      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-zinc-200 sticky top-20 z-40">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { value: 'all', label: 'All Updates' },
              { value: 'hiring_drive', label: 'Hiring Drives' },
              { value: 'interview_questions', label: 'Interview Questions' },
              { value: 'market_trends', label: 'Market Trends' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                data-testid={`filter-${tab.value}`}
                className={`px-6 py-3 font-bold text-sm tracking-tight whitespace-nowrap transition-all ${
                  filter === tab.value
                    ? 'bg-brand text-white'
                    : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Updates Grid */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="font-mono text-brand">LOADING UPDATES...</div>
            </div>
          ) : filteredUpdates.length === 0 ? (
            <div className="text-center py-20">
              <div className="font-mono text-zinc-500">NO UPDATES AVAILABLE</div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="interview-updates-grid">
              {filteredUpdates.map((update, index) => {
                const Icon = getCategoryIcon(update.category);
                return (
                  <motion.div
                    key={update.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border border-zinc-200 p-6 hover:bg-zinc-50 transition-colors"
                    data-testid={`update-${index}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`px-3 py-1.5 border text-xs font-mono font-semibold tracking-wider ${getCategoryColor(update.category)}`}>
                        {update.category.replace('_', ' ').toUpperCase()}
                      </div>
                      <Icon className="w-5 h-5 text-brand" />
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl mb-2">{update.title}</h3>
                    
                    {update.company && (
                      <div className="text-sm text-brand font-semibold mb-2">{update.company}</div>
                    )}
                    
                    <p className="text-zinc-600 text-sm mb-4">{update.description}</p>
                    
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <Calendar className="w-3 h-3" />
                      {update.date}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
      
      {/* Resources Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="font-heading font-extrabold text-3xl mb-12 text-center">Interview Preparation Resources</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MessageSquare,
                title: "Technical Interview Questions",
                desc: "Curated list of commonly asked technical questions for various roles"
              },
              {
                icon: Briefcase,
                title: "Company-Specific Prep",
                desc: "Preparation materials tailored for top tech companies"
              },
              {
                icon: TrendingUp,
                title: "Salary Trends & Insights",
                desc: "Stay updated with current salary trends and negotiation tips"
              }
            ].map((resource, index) => (
              <div key={index} className="border border-zinc-200 bg-white p-8 text-center">
                <div className="w-14 h-14 bg-brand mx-auto mb-4 flex items-center justify-center">
                  <resource.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{resource.title}</h3>
                <p className="text-sm text-zinc-600">{resource.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="font-heading font-extrabold text-4xl mb-6">
            WANT PERSONALIZED INTERVIEW COACHING?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Book a one-on-one session with our interview experts
          </p>
          <a
            href="/contact"
            data-testid="interview-prep-cta-button"
            className="inline-block bg-white text-brand px-10 py-5 font-bold text-sm tracking-tight hover:bg-zinc-100 transition-colors"
          >
            BOOK COACHING SESSION
          </a>
        </div>
      </section>
    </div>
  );
};

export default InterviewPrepPage;