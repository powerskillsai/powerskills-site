import React, { useState } from 'react';
import { Search, BookOpen, FileText, Video, Download, ChevronRight, Filter } from 'lucide-react';

const KnowledgeBase = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Resources', count: 156 },
    { id: 'articles', name: 'Articles', count: 45 },
    { id: 'tutorials', name: 'Tutorials', count: 38 },
    { id: 'videos', name: 'Videos', count: 29 },
    { id: 'guides', name: 'Guides', count: 24 },
    { id: 'templates', name: 'Templates', count: 20 }
  ];

  const resources = [
    {
      id: 1,
      title: 'Introduction to Machine Learning',
      description: 'Comprehensive guide covering the fundamentals of machine learning algorithms and their practical applications.',
      type: 'article',
      category: 'articles',
      readTime: '12 min read',
      downloads: 2150,
      icon: FileText,
      featured: true,
      tags: ['ML', 'Beginner', 'Fundamentals']
    },
    {
      id: 2,
      title: 'Python AI Development Toolkit',
      description: 'Essential Python libraries and frameworks for AI development with code examples and best practices.',
      type: 'template',
      category: 'templates',
      readTime: 'Quick reference',
      downloads: 3200,
      icon: Download,
      featured: true,
      tags: ['Python', 'Tools', 'Development']
    },
    {
      id: 3,
      title: 'Building Neural Networks from Scratch',
      description: 'Step-by-step tutorial on creating and training neural networks using modern frameworks.',
      type: 'tutorial',
      category: 'tutorials',
      readTime: '35 min',
      downloads: 1890,
      icon: BookOpen,
      featured: false,
      tags: ['Neural Networks', 'Deep Learning', 'Tutorial']
    },
    {
      id: 4,
      title: 'AI Ethics and Responsible Development',
      description: 'Understanding ethical considerations and best practices for responsible AI development.',
      type: 'video',
      category: 'videos',
      readTime: '22 min watch',
      downloads: 1250,
      icon: Video,
      featured: true,
      tags: ['Ethics', 'Responsibility', 'Best Practices']
    },
    {
      id: 5,
      title: 'Data Preprocessing Masterclass',
      description: 'Complete guide to data cleaning, transformation, and preparation for machine learning models.',
      type: 'guide',
      category: 'guides',
      readTime: '18 min read',
      downloads: 2450,
      icon: FileText,
      featured: false,
      tags: ['Data Science', 'Preprocessing', 'ML Pipeline']
    },
    {
      id: 6,
      title: 'Advanced Deep Learning Architectures',
      description: 'Exploration of cutting-edge neural network architectures and their real-world applications.',
      type: 'article',
      category: 'articles',
      readTime: '25 min read',
      downloads: 1680,
      icon: FileText,
      featured: false,
      tags: ['Deep Learning', 'Architecture', 'Advanced']
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredResources = resources.filter(resource => resource.featured);

  return (
    <section id="knowledge" className="py-24 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-anton text-white mb-6 uppercase">Knowledge Base</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
            Comprehensive resources, tutorials, and insights from AI experts
          </p>
        </div>

        {/* Featured Resources */}
        <div className="mb-16">
          <h3 className="text-2xl font-anton text-white mb-8 uppercase">Featured Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 backdrop-blur-sm p-6 rounded-2xl border border-brand-green/20 hover:border-brand-green/40 transition-all duration-500 group hover:transform hover:scale-105"
              >
                <resource.icon className="h-8 w-8 text-brand-green mb-4" />
                <h4 className="text-lg font-anton text-white mb-3 uppercase">{resource.title}</h4>
                <p className="text-gray-400 mb-4 text-sm font-montserrat font-light leading-relaxed">{resource.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs bg-brand-green/10 text-brand-green px-2 py-1 rounded-full font-montserrat">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 font-montserrat">
                  <span>{resource.readTime}</span>
                  <span>{resource.downloads} downloads</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search knowledge base..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-900/60 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light"
                />
              </div>
            </div>
            <div className="lg:w-64">
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-900/60 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-brand-green/50 transition-colors font-montserrat font-light appearance-none"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className="bg-gray-900/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-brand-green/30 transition-all duration-500 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <resource.icon className="h-6 w-6 text-brand-green flex-shrink-0" />
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-brand-green transition-colors" />
              </div>
              
              <h4 className="text-lg font-anton text-white mb-3 group-hover:text-brand-green transition-colors uppercase">
                {resource.title}
              </h4>
              <p className="text-gray-400 mb-4 text-sm font-montserrat font-light leading-relaxed">{resource.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {resource.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full font-montserrat">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500 font-montserrat">
                <span className="capitalize bg-gray-800/50 px-2 py-1 rounded">
                  {resource.type}
                </span>
                <div className="flex items-center space-x-4">
                  <span>{resource.readTime}</span>
                  <span>{resource.downloads} downloads</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg font-montserrat font-light">No resources found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default KnowledgeBase;