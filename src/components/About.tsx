import React from 'react';
import { Heart, Lightbulb, Shield, Zap } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Anna Hawryluk-Wiraszka',
      role: 'Founder & CEO',
      bio: 'AI researcher with 15+ years experience, former Google AI team member specializing in practical AI implementation.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Artur Ciszczoń',
      role: 'Head of Training',
      bio: 'Educational technology expert with experience in corporate training and digital transformation.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Tomasz Sulikowski',
      role: 'AI Strategy Director',
      bio: 'Former Microsoft executive connecting education with real industry needs and market demands.',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const polishAdvantages = [
    {
      icon: Heart,
      title: 'Polish Market Understanding',
      description: 'Deep knowledge of Polish business culture, regulations, and specific market needs.'
    },
    {
      icon: Lightbulb,
      title: 'Local Case Studies',
      description: 'Real examples from Polish companies and institutions, making learning more relevant.'
    },
    {
      icon: Shield,
      title: 'GDPR & Local Compliance',
      description: 'Training that considers Polish and EU legal requirements for AI implementation.'
    },
    {
      icon: Zap,
      title: 'Accessible Language',
      description: 'Complex AI concepts explained in clear Polish, without unnecessary technical jargon.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">About PowerSkills.ai</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Making AI accessible to everyone in Poland and beyond
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-brand-green/10 to-brand-green/5 backdrop-blur-sm p-12 rounded-3xl border border-brand-green/20 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-anton text-white mb-6 uppercase">Our Mission</h3>
            <p className="text-lg text-gray-300 leading-relaxed font-montserrat font-light mb-6">
              At PowerSkills.ai, we believe AI education should be accessible to everyone, regardless of technical background. 
              We specialize in practical, hands-on training that delivers immediate results using real data and Polish market realities.
            </p>
            <div className="text-brand-green font-anton text-xl uppercase">
              Zero Code, Zero Fear - Maximum Results
            </div>
          </div>
        </div>

        {/* Polish Advantage */}
        <div className="mb-20">
          <h3 className="text-3xl font-anton text-white mb-12 text-center uppercase">Training Based on Polish Realities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {polishAdvantages.map((advantage, index) => (
              <div
                key={index}
                className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 text-center group hover:transform hover:scale-105"
              >
                <advantage.icon className="h-10 w-10 text-brand-green mx-auto mb-4" />
                <h4 className="text-lg font-anton text-white mb-3 uppercase">{advantage.title}</h4>
                <p className="text-gray-400 text-sm font-montserrat font-light leading-relaxed">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-20">
          <h3 className="text-3xl font-anton text-white mb-8 text-center uppercase">Our Story</h3>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 text-gray-300 font-montserrat font-light leading-relaxed text-center">
              <p>
                PowerSkills.ai was founded with a simple observation: AI education in Poland was either too technical 
                or too theoretical. We saw professionals struggling to implement AI in their daily work because 
                existing training didn't address real Polish business needs.
              </p>
              <p>
                Our approach is different. We focus on practical implementation using your actual data, 
                understanding Polish market specifics, and providing ongoing support that ensures real results. 
                Every training session ends with participants having ready-to-use tools and prompts.
              </p>
              <p>
                Today, we've trained thousands of Polish professionals, from small business owners to government 
                officials, always maintaining our core principle: AI should be accessible to everyone, 
                regardless of technical background.
              </p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-3xl font-anton text-white mb-12 text-center uppercase">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 text-center group hover:transform hover:scale-105"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-anton text-white mb-1 uppercase">{member.name}</h4>
                <p className="text-brand-green text-sm mb-3 font-montserrat font-medium">{member.role}</p>
                <p className="text-gray-400 text-sm font-montserrat font-light leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;