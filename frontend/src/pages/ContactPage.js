import React, { useState } from 'react';
import axios from 'axios';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, formData);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you shortly.",
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };
  
  const handleWhatsApp = () => {
    window.open('https://wa.me/918500722789?text=Hi, I would like to know more about VNS Talent Hub courses', '_blank');
  };
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-brand mb-4">
              GET IN TOUCH
            </div>
            <h1 className="font-heading font-black text-5xl md:text-6xl tracking-tighter uppercase mb-6">
              CONTACT US
            </h1>
            <p className="text-xl text-zinc-700 leading-relaxed">
              Have questions? We're here to help. Reach out to us and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading font-extrabold text-3xl mb-8">Get In Touch</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4 border border-zinc-200 p-6">
                  <div className="w-12 h-12 bg-brand flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold mb-1">Phone</div>
                    <a href="tel:+918500722789" className="text-zinc-600 hover:text-brand">
                      +91 8500722789
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 border border-zinc-200 p-6">
                  <div className="w-12 h-12 bg-brand flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold mb-1">Email</div>
                    <a href="mailto:info@vnstalenthub.in" className="text-zinc-600 hover:text-brand">
                      info@vnstalenthub.in
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 border border-zinc-200 p-6">
                  <div className="w-12 h-12 bg-brand flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold mb-1">Location</div>
                    <p className="text-zinc-600">
                      VNS Talent Hub<br />
                      Professional Training Center<br />
                      India
                    </p>
                  </div>
                </div>
              </div>
              
              {/* WhatsApp CTA */}
              <div className="border border-green-200 bg-green-50 p-8">
                <div className="flex items-start gap-4">
                  <MessageCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-2">Quick Response on WhatsApp</h3>
                    <p className="text-zinc-600 mb-4">
                      Get instant replies to your queries on WhatsApp
                    </p>
                    <button
                      onClick={handleWhatsApp}
                      data-testid="whatsapp-button"
                      className="bg-green-600 text-white px-6 py-3 font-bold text-sm tracking-tight hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      CHAT ON WHATSAPP
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <div className="border border-zinc-200 p-8">
                <h2 className="font-heading font-extrabold text-2xl mb-6">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      data-testid="contact-name-input"
                      className="w-full border-zinc-300 focus:border-brand rounded-none"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      data-testid="contact-email-input"
                      className="w-full border-zinc-300 focus:border-brand rounded-none"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold mb-2">
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      data-testid="contact-phone-input"
                      className="w-full border-zinc-300 focus:border-brand rounded-none"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      data-testid="contact-message-textarea"
                      className="w-full border-zinc-300 focus:border-brand rounded-none resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={submitting}
                    data-testid="contact-submit-button"
                    className="w-full bg-brand text-white px-6 py-6 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button rounded-none"
                  >
                    {submitting ? (
                      'SENDING...'
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        SEND MESSAGE
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Business Hours */}
      <section className="py-16 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading font-extrabold text-2xl mb-8">Business Hours</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-zinc-200 bg-white p-6">
                <div className="font-bold mb-2">Monday - Saturday</div>
                <div className="text-zinc-600">9:00 AM - 8:00 PM</div>
              </div>
              <div className="border border-zinc-200 bg-white p-6">
                <div className="font-bold mb-2">Sunday</div>
                <div className="text-zinc-600">10:00 AM - 6:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
