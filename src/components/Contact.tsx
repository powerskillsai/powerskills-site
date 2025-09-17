import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    interest: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          company: '',
          subject: '',
          message: '',
          interest: 'general'
        });
      }, 3000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@powerskills.ai',
      link: 'mailto:hello@powerskills.ai'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+48 123 456 789',
      link: 'tel:+48123456789'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: 'Warsaw, Poland',
      link: null
    }
  ];

  const benefits = [
    'Industry-leading curriculum designed by experts',
    'Personalized learning paths and mentorship',
    'Hands-on projects with real business applications',
    'Career support and professional networking',
    'Flexible learning options for busy professionals',
    'Internationally recognized certifications'
  ];

  return (
    <section id="contact" className="py-24 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">Get In Touch</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Ready to transform your career with AI? Let's discuss how we can help you achieve your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-anton text-white mb-8 uppercase">Contact Information</h3>
            
            <div className="space-y-6 mb-12">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-brand-green/10 p-4 rounded-xl">
                    <info.icon className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-lg font-anton text-white mb-1 uppercase">{info.title}</h4>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light"
                      >
                        {info.details}
                      </a>
                    ) : (
                      <p className="text-gray-300 font-montserrat font-light">{info.details}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-brand-green/10 to-brand-green/5 backdrop-blur-sm p-8 rounded-2xl border border-brand-green/20">
              <div className="flex items-center mb-4">
                <MessageSquare className="h-6 w-6 text-brand-green mr-3" />
                <h4 className="text-lg font-anton text-white uppercase">Why Choose PowerSkills.ai?</h4>
              </div>
              <ul className="space-y-3 text-gray-300">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start font-montserrat font-light">
                    <CheckCircle className="h-5 w-5 text-brand-green mr-3 mt-0.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
              <h3 className="text-3xl font-anton text-white mb-8 uppercase">Send us a message</h3>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-brand-green mx-auto mb-4" />
                  <h4 className="text-xl font-anton text-white mb-2 uppercase">Message Sent!</h4>
                  <p className="text-gray-300 font-montserrat font-light">Thank you for your interest. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label htmlFor="interest" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                        Interest
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="courses">Individual Courses</option>
                        <option value="corporate">Corporate Training</option>
                        <option value="consulting">Consulting Services</option>
                        <option value="partnership">Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-montserrat font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors resize-none font-montserrat font-light"
                      placeholder="Tell us more about your needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-4 px-6 rounded-xl font-montserrat font-medium flex items-center justify-center space-x-3 transition-all transform hover:scale-105 shadow-lg shadow-brand-green/25"
                  >
                    <span>Send Message</span>
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;