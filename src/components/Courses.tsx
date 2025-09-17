import React, { useState } from 'react';
import { Clock, Users, Star, ArrowRight, X, Calendar, BookOpen, Video, Award } from 'lucide-react';

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      title: 'AI for Managers',
      description: 'Leadership in the age of artificial intelligence - strategic implementation and team management',
      duration: '2 days',
      students: 450,
      rating: 4.9,
      price: '€899',
      level: 'Executive',
      nextStart: '2025-02-15',
      format: 'Hybrid',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Strategic AI implementation course for managers and team leaders focusing on practical leadership in AI transformation.',
        curriculum: [
          'AI Strategy Development',
          'Team Leadership in AI Projects',
          'Change Management for AI',
          'ROI Measurement and KPIs',
          'Ethical AI Implementation',
          'Building AI-Ready Culture'
        ],
        prerequisites: 'Management experience required',
        certificate: 'AI Leadership Certificate'
      }
    },
    {
      id: 2,
      title: 'Prompt-Book Mastery',
      description: 'Master the art of prompt engineering with our comprehensive digital library',
      duration: '1 day',
      students: 890,
      rating: 4.8,
      price: '€299',
      level: 'All Levels',
      nextStart: '2025-02-20',
      format: 'Online',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Comprehensive training on creating and using effective prompts across different AI platforms and use cases.',
        curriculum: [
          'Prompt Engineering Fundamentals',
          'Industry-Specific Prompts',
          'Advanced Prompt Techniques',
          'Prompt Library Management',
          'Quality Assessment',
          'Continuous Improvement'
        ],
        prerequisites: 'Basic AI knowledge helpful',
        certificate: 'Prompt Engineering Certificate'
      }
    },
    {
      id: 3,
      title: 'AI for Educators',
      description: 'Transform your teaching with AI tools - create engaging content and save preparation time',
      duration: '3 days',
      students: 650,
      rating: 4.7,
      price: '€599',
      level: 'Educator',
      nextStart: '2025-03-01',
      format: 'Stationary',
      image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Specialized training for teachers and educators on integrating AI tools into curriculum and teaching methods.',
        curriculum: [
          'AI Tools for Content Creation',
          'Interactive Learning Materials',
          'Assessment and Feedback',
          'Personalized Learning Paths',
          'Classroom Management with AI',
          'AI Ambassador Program'
        ],
        prerequisites: 'Teaching experience required',
        certificate: 'AI Educator Certificate'
      }
    },
    {
      id: 4,
      title: 'Family AI Workshop',
      description: 'AI tools for parents - organize family life and support children\'s learning',
      duration: '4 hours',
      students: 320,
      rating: 4.6,
      price: '€199',
      level: 'Beginner',
      nextStart: '2025-02-25',
      format: 'Local Workshop',
      image: 'https://images.pexels.com/photos/8386427/pexels-photo-8386427.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Practical AI applications for family life, home organization, and supporting children\'s education.',
        curriculum: [
          'Home Organization with AI',
          'Educational Support Tools',
          'Family Planning and Scheduling',
          'Creative Projects with Kids',
          'Safety and Privacy',
          'Building Digital Literacy'
        ],
        prerequisites: 'No technical background needed',
        certificate: 'Family AI Certificate'
      }
    },
    {
      id: 5,
      title: 'AI for Young Learners',
      description: 'Interactive AI classes for children and teenagers - learn faster and more effectively',
      duration: '6 weeks',
      students: 780,
      rating: 4.8,
      price: '€399',
      level: 'Youth',
      nextStart: '2025-02-10',
      format: 'Online + TikTok',
      image: 'https://images.pexels.com/photos/8386425/pexels-photo-8386425.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Age-appropriate AI education for young people, combining learning with social media and interactive content.',
        curriculum: [
          'AI Basics for Young Minds',
          'Creative AI Projects',
          'Study Enhancement Tools',
          'Digital Citizenship',
          'Future Career Preparation',
          'Social Media Integration'
        ],
        prerequisites: 'Ages 10-18, basic computer skills',
        certificate: 'Young AI Explorer Certificate'
      }
    },
    {
      id: 6,
      title: 'Institutional AI Training',
      description: 'Safe and effective AI implementation for government and institutional employees',
      duration: '5 days',
      students: 200,
      rating: 4.9,
      price: '€1299',
      level: 'Professional',
      nextStart: '2025-03-15',
      format: 'On-site',
      image: 'https://images.pexels.com/photos/8386421/pexels-photo-8386421.jpeg?auto=compress&cs=tinysrgb&w=400',
      details: {
        overview: 'Specialized training for government and institutional workers focusing on secure and compliant AI usage.',
        curriculum: [
          'AI in Public Administration',
          'Compliance and Security',
          'Process Optimization',
          'Citizen Service Enhancement',
          'Data Protection',
          'Implementation Scenarios'
        ],
        prerequisites: 'Government or institutional employment',
        certificate: 'Institutional AI Certificate'
      }
    }
  ];

  const CourseModal = ({ course, onClose }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-2xl font-anton text-white uppercase">{course.title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-gray-400 font-montserrat">
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students} students
                  </span>
                  <span className="flex items-center">
                    <Star className="h-4 w-4 mr-1 text-yellow-400" />
                    {course.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-anton text-brand-green">{course.price}</div>
                  <span className="text-sm bg-brand-green/10 text-brand-green px-3 py-1 rounded-full font-montserrat">
                    {course.format}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-400 font-montserrat">
                  <Calendar className="h-4 w-4 mr-1" />
                  Next start: {course.nextStart}
                </div>
                <button className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-xl font-montserrat font-medium transition-colors">
                  Enroll Now
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-anton text-white mb-3 uppercase">Course Overview</h4>
                <p className="text-gray-300 font-montserrat font-light leading-relaxed">{course.details.overview}</p>
              </div>
              
              <div>
                <h4 className="text-xl font-anton text-white mb-3 uppercase">Curriculum</h4>
                <ul className="space-y-2">
                  {course.details.curriculum.map((item, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start font-montserrat font-light">
                      <div className="w-1.5 h-1.5 bg-brand-green rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-xl font-anton text-white mb-3 uppercase">Prerequisites</h4>
                <p className="text-gray-300 font-montserrat font-light">{course.details.prerequisites}</p>
              </div>
              
              <div>
                <h4 className="text-xl font-anton text-white mb-3 uppercase">Certificate</h4>
                <p className="text-gray-300 font-montserrat font-light">{course.details.certificate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="courses" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">Training Programs</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Specialized courses designed for different audiences and skill levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 overflow-hidden group hover:transform hover:scale-105"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-montserrat font-medium text-brand-green bg-brand-green/10 px-3 py-1 rounded-full">
                    {course.level}
                  </span>
                  <span className="text-2xl font-anton text-brand-green">{course.price}</span>
                </div>
                
                <h3 className="text-xl font-anton text-white mb-3 uppercase">{course.title}</h3>
                <p className="text-gray-400 mb-4 font-montserrat font-light leading-relaxed">{course.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4 font-montserrat">
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students}
                  </span>
                  <span className="flex items-center">
                    <Star className="h-4 w-4 mr-1 text-yellow-400" />
                    {course.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4 font-montserrat">
                  <span className="bg-gray-700/50 px-2 py-1 rounded">{course.format}</span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {course.nextStart}
                  </span>
                </div>
                
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-xl font-montserrat font-medium flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </section>
  );
};

export default Courses;