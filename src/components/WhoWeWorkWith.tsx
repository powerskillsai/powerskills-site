import React from 'react';
import { Briefcase, GraduationCap, Home, Users, Building2, Zap, Calendar, BookOpen, Headphones, CheckCircle, Target, Clock, Shield } from 'lucide-react';

const WhoWeWorkWith = () => {
  const customerSegments = [
    {
      icon: Briefcase,
      title: 'Managers and Team Leaders',
      goal: 'Efficiency, time savings, better management',
      offer: ['AI-Productivity Sprint', 'Audits', 'Consultations'],
      color: 'from-blue-500/20 to-blue-600/10'
    },
    {
      icon: Home,
      title: 'Parents (30–50 years old)',
      goal: 'Organizing life, helping children with learning',
      offer: ['Local workshops', 'Prompt-Book', 'Challenges'],
      color: 'from-pink-500/20 to-pink-600/10'
    },
    {
      icon: Users,
      title: 'Children and Teenagers (10–18)',
      goal: 'Faster learning, educational support',
      offer: ['AI classes', 'Quizzes', 'TikTok content'],
      color: 'from-green-500/20 to-green-600/10'
    },
    {
      icon: Building2,
      title: 'Civil Servants & Institutional Employees',
      goal: 'Safe and effective use of AI',
      offer: ['Administration scenarios', 'Institutional training'],
      color: 'from-purple-500/20 to-purple-600/10'
    },
    {
      icon: GraduationCap,
      title: 'Teachers and Educators',
      goal: 'Less preparation, more engaging materials',
      offer: ['Prompt-Book', 'Workshops', 'AI Ambassador program'],
      color: 'from-orange-500/20 to-orange-600/10'
    },
    {
      icon: Zap,
      title: 'Companies in Digital Transformation',
      goal: 'AI readiness assessment, organizational culture',
      offer: ['Audit', 'Training', 'Implementation map'],
      color: 'from-cyan-500/20 to-cyan-600/10'
    }
  ];

  const products = [
    {
      icon: Calendar,
      title: 'Stationary Workshops',
      description: '3–5 hours, max. 12 people',
      highlight: false
    },
    {
      icon: Zap,
      title: 'AI-Productivity Sprint',
      description: 'At your company, using your data',
      highlight: true
    },
    {
      icon: Headphones,
      title: 'Post-Course Program',
      description: '90 days: challenges, hotline, community',
      highlight: true
    },
    {
      icon: BookOpen,
      title: 'Prompt-Book',
      description: 'Digital library of prompts',
      highlight: false
    },
    {
      icon: Target,
      title: 'Individual Consultations',
      description: 'Follow-ups for companies',
      highlight: false
    },
    {
      icon: Shield,
      title: 'Digital Products',
      description: 'Templates, playbooks, online courses',
      highlight: false
    }
  ];

  const valueProps = [
    {
      title: 'Zero Code, Zero Fear',
      description: 'Learn AI without technical language'
    },
    {
      title: 'Prompt = Product',
      description: 'Each exercise ends with a finished result'
    },
    {
      title: '90 Days of Support',
      description: 'We don\'t leave you alone after training'
    },
    {
      title: 'Local Community',
      description: 'You are part of a group, not just a customer'
    }
  ];

  const uniqueness = [
    'Real implementations on your data',
    'Practical prompts and ready-to-use tools',
    'Training based on Polish realities',
    'Emotional and educational support',
    'Education without technological barriers – accessible to everyone'
  ];

  return (
    <section className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">Who PowerSkills.ai Is For</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Tailored AI solutions for diverse professionals and organizations
          </p>
        </div>

        {/* Customer Segments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {customerSegments.map((segment, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${segment.color} backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 group hover:transform hover:scale-105`}
            >
              <div className="mb-6">
                <segment.icon className="h-12 w-12 text-brand-green group-hover:text-brand-green-light transition-colors" />
              </div>
              <h3 className="text-xl font-anton text-white mb-3 uppercase">{segment.title}</h3>
              <div className="mb-4">
                <p className="text-sm text-gray-400 font-montserrat font-medium mb-2">GOAL:</p>
                <p className="text-gray-300 font-montserrat font-light leading-relaxed">{segment.goal}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 font-montserrat font-medium mb-3">OFFER:</p>
                <ul className="space-y-2">
                  {segment.offer.map((item, idx) => (
                    <li key={idx} className="text-gray-300 flex items-center font-montserrat font-light text-sm">
                      <div className="w-1.5 h-1.5 bg-brand-green rounded-full mr-3 flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Products & Services */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-anton text-white mb-4 uppercase">Our Products & Services</h3>
            <p className="text-lg text-gray-300 font-montserrat font-light">
              Comprehensive solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className={`${
                  product.highlight 
                    ? 'bg-gradient-to-br from-brand-green/20 to-brand-green/10 border-brand-green/30' 
                    : 'bg-gray-800/60 border-gray-700/50'
                } backdrop-blur-sm p-6 rounded-2xl border hover:border-brand-green/30 transition-all duration-500 group`}
              >
                <div className="flex items-start justify-between mb-4">
                  <product.icon className={`h-8 w-8 ${product.highlight ? 'text-brand-green' : 'text-gray-400'} group-hover:text-brand-green transition-colors`} />
                  {product.highlight && (
                    <span className="text-xs bg-brand-green/20 text-brand-green px-2 py-1 rounded-full font-montserrat font-medium">
                      Featured
                    </span>
                  )}
                </div>
                <h4 className="text-lg font-anton text-white mb-2 uppercase">{product.title}</h4>
                <p className="text-gray-400 font-montserrat font-light text-sm">{product.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Value Proposition */}
        <div className="bg-gradient-to-r from-brand-green/10 to-brand-green/5 backdrop-blur-sm p-12 rounded-3xl border border-brand-green/20 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-anton text-white mb-4 uppercase">Our Value Proposition</h3>
            <p className="text-lg text-gray-300 font-montserrat font-light">
              What makes PowerSkills.ai different
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, index) => (
              <div key={index} className="text-center">
                <div className="bg-brand-green/10 p-6 rounded-2xl mb-4 group hover:bg-brand-green/20 transition-colors">
                  <CheckCircle className="h-8 w-8 text-brand-green mx-auto" />
                </div>
                <h4 className="text-lg font-anton text-white mb-3 uppercase">{prop.title}</h4>
                <p className="text-gray-400 text-sm font-montserrat font-light leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Uniqueness */}
        <div className="text-center">
          <h3 className="text-3xl font-anton text-white mb-8 uppercase">What Makes Us Unique</h3>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {uniqueness.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 text-left">
                  <div className="w-2 h-2 bg-brand-green rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-300 font-montserrat font-light leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;