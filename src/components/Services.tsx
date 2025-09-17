import React from 'react';
import { Brain, Users, Target, BookOpen, Lightbulb, TrendingUp, Zap, Calendar, Shield, Headphones } from 'lucide-react';

const Services = () => {
  const coreServices = [
    {
      icon: Zap,
      title: 'AI-Productivity Sprint',
      description: 'Intensive on-site training using your company\'s actual data for immediate results.',
      features: ['Real data implementation', 'Immediate productivity gains', 'Custom solutions', 'Team collaboration']
    },
    {
      icon: Calendar,
      title: 'Stationary Workshops',
      description: 'Intimate 3-5 hour sessions with maximum 12 participants for personalized attention.',
      features: ['Small group focus', 'Hands-on learning', 'Interactive exercises', 'Immediate feedback']
    },
    {
      icon: BookOpen,
      title: 'Prompt-Book Library',
      description: 'Digital collection of ready-to-use prompts and templates for various industries.',
      features: ['Industry-specific prompts', 'Regular updates', 'Easy implementation', 'Best practices']
    },
    {
      icon: Headphones,
      title: '90-Day Support Program',
      description: 'Extended post-training support including challenges, hotline access, and community.',
      features: ['Weekly challenges', '24/7 hotline', 'Community access', 'Progress tracking']
    },
    {
      icon: Shield,
      title: 'AI-Readiness Audits',
      description: 'Comprehensive assessment of your organization\'s AI capabilities and readiness.',
      features: ['Current state analysis', 'Gap identification', 'Implementation roadmap', 'Risk assessment']
    },
    {
      icon: Target,
      title: 'Individual Consultations',
      description: 'Personalized guidance and follow-up sessions for companies and professionals.',
      features: ['One-on-one sessions', 'Customized advice', 'Progress monitoring', 'Strategic planning']
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">Our Services</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Practical AI solutions designed for real-world implementation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 group hover:transform hover:scale-105"
            >
              <div className="mb-6">
                <service.icon className="h-12 w-12 text-brand-green group-hover:text-brand-green-light transition-colors" />
              </div>
              <h3 className="text-2xl font-anton text-white mb-4 uppercase">{service.title}</h3>
              <p className="text-gray-400 mb-6 font-montserrat font-light leading-relaxed">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center font-montserrat font-light">
                    <div className="w-1.5 h-1.5 bg-brand-green rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Special Highlight */}
        <div className="mt-16 bg-gradient-to-r from-brand-green/10 to-brand-green/5 backdrop-blur-sm p-8 rounded-2xl border border-brand-green/20 text-center">
          <h3 className="text-2xl font-anton text-white mb-4 uppercase">Zero Code, Zero Fear Approach</h3>
          <p className="text-lg text-gray-300 font-montserrat font-light max-w-3xl mx-auto">
            All our services follow the principle of making AI accessible to everyone, regardless of technical background. 
            Every session ends with practical, ready-to-use results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;