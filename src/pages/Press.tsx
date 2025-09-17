import React, { useState } from 'react';
import { Download, Mail, Phone, MapPin, ExternalLink, Copy, CheckCircle, FileText, Image, Video, Quote, ArrowLeft } from 'lucide-react';

const PressPage = () => {
  const [copiedText, setCopiedText] = useState('');

  const boilerplateText = `powerskills.ai to polska inicjatywa edukacyjna, która wspiera ludzi i organizacje w oswajaniu sztucznej inteligencji.

Uczymy AI w praktyce – bez kodowania, bez stresu, bez niezrozumiałego żargonu.

Prowadzimy warsztaty, szkolenia i audyty dla firm, nauczycieli, rodziców i instytucji publicznych. Pokazujemy, jak AI może realnie pomóc w pracy i życiu codziennym – od organizacji spotkań, przez edukację, po automatyzację dokumentów.`;

  const pressReleases = [
    {
      date: '2024-12-15',
      title: 'PowerSkills.ai launches AI training for Polish institutions',
      description: 'New program helps government agencies implement AI safely and effectively'
    },
    {
      date: '2024-11-20',
      title: 'Over 10,000 professionals trained in practical AI skills',
      description: 'Milestone achievement demonstrates growing demand for accessible AI education'
    },
    {
      date: '2024-10-05',
      title: 'PowerSkills.ai introduces family AI workshops',
      description: 'New program helps parents organize family life and support children\'s learning with AI'
    }
  ];

  const quotes = [
    {
      text: "AI nie musi być skomplikowane. Naszą misją jest pokazanie, że każdy może nauczyć się używać AI w swojej codziennej pracy, niezależnie od wykształcenia technicznego.",
      author: "Anna Hawryluk-Wiraszka, Founder & CEO",
      context: "O misji PowerSkills.ai"
    },
    {
      text: "Widzimy ogromny potencjał AI w polskich firmach i instytucjach. Kluczem jest praktyczne podejście – uczymy na rzeczywistych danych i problemach naszych klientów.",
      author: "Anna Hawryluk-Wiraszka, Founder & CEO",
      context: "O AI w Polsce"
    },
    {
      text: "Każde nasze szkolenie kończy się gotowym do użycia narzędziem. To nasza filozofia – prompt równa się produkt.",
      author: "Anna Hawryluk-Wiraszka, Founder & CEO",
      context: "O metodologii szkoleniowej"
    }
  ];

  const downloadableAssets = [
    {
      category: 'Logos',
      items: [
        { name: 'PowerSkills.ai Logo - Color (PNG)', size: '2.1 MB', format: 'PNG' },
        { name: 'PowerSkills.ai Logo - Black (PNG)', size: '1.8 MB', format: 'PNG' },
        { name: 'PowerSkills.ai Logo - White (PNG)', size: '1.9 MB', format: 'PNG' },
        { name: 'PowerSkills.ai Logo - Vector (SVG)', size: '45 KB', format: 'SVG' }
      ]
    },
    {
      category: 'Team Photos',
      items: [
        { name: 'Anna Hawryluk-Wiraszka - Portrait', size: '3.2 MB', format: 'JPG' },
        { name: 'Anna Hawryluk-Wiraszka - Working', size: '2.8 MB', format: 'JPG' },
        { name: 'Team Photo - Office', size: '4.1 MB', format: 'JPG' },
        { name: 'Team Photo - Workshop', size: '3.7 MB', format: 'JPG' }
      ]
    },
    {
      category: 'Workshop Photos',
      items: [
        { name: 'Corporate Training Session', size: '3.5 MB', format: 'JPG' },
        { name: 'Family Workshop', size: '2.9 MB', format: 'JPG' },
        { name: 'Teacher Training', size: '3.1 MB', format: 'JPG' },
        { name: 'AI-Productivity Sprint', size: '3.8 MB', format: 'JPG' }
      ]
    },
    {
      category: 'Documents',
      items: [
        { name: 'PowerSkills.ai - About Us Brief (PL)', size: '1.2 MB', format: 'PDF' },
        { name: 'PowerSkills.ai - About Us Brief (EN)', size: '1.1 MB', format: 'PDF' },
        { name: 'Company Fact Sheet', size: '890 KB', format: 'PDF' }
      ]
    }
  ];

  const socialLinks = [
    { platform: 'TikTok', url: '@powerskills.ai', followers: '15.2K' },
    { platform: 'Instagram', url: '@powerskills.ai', followers: '8.7K' },
    { platform: 'LinkedIn', url: 'PowerSkills.ai', followers: '12.3K' },
    { platform: 'YouTube', url: 'PowerSkills.ai', followers: '5.1K' }
  ];

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center space-x-2 text-gray-300 hover:text-brand-green transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="font-montserrat font-light">Back to Home</span>
              </a>
            </div>
            
            <div className="flex items-center">
              <img 
                src="/src/assets/powerskills.ai dark bez tła.png" 
                alt="PowerSkills.ai" 
                className="h-8 w-auto"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h1 className="text-5xl font-anton text-white mb-6 uppercase">Dla Prasy</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-montserrat font-light">
              Szukasz informacji o powerskills.ai? Jesteś dziennikarzem, partnerem medialnym lub tworzysz materiały o edukacji, AI lub transformacji cyfrowej? Poniżej znajdziesz wszystko, co może Ci się przydać.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About Us Boilerplate */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-anton text-white uppercase">About Us (Boilerplate)</h2>
                  <button
                    onClick={() => copyToClipboard(boilerplateText, 'boilerplate')}
                    className="flex items-center space-x-2 text-brand-green hover:text-brand-green-light transition-colors"
                  >
                    {copiedText === 'boilerplate' ? <CheckCircle className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                    <span className="text-sm font-montserrat">
                      {copiedText === 'boilerplate' ? 'Skopiowane!' : 'Kopiuj'}
                    </span>
                  </button>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/30">
                  <p className="text-gray-300 font-montserrat font-light leading-relaxed whitespace-pre-line">
                    {boilerplateText}
                  </p>
                </div>
                <p className="text-sm text-gray-400 mt-4 font-montserrat font-light">
                  Do użytku w artykułach i komunikatach prasowych
                </p>
              </div>

              {/* Press Releases */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <h2 className="text-2xl font-anton text-white mb-6 uppercase">Komunikaty Prasowe i Wydarzenia</h2>
                <div className="space-y-6">
                  {pressReleases.map((release, index) => (
                    <div key={index} className="border-l-4 border-brand-green/30 pl-6 py-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-brand-green font-montserrat font-medium">{release.date}</span>
                        <ExternalLink className="h-4 w-4 text-gray-400 hover:text-brand-green transition-colors cursor-pointer" />
                      </div>
                      <h3 className="text-lg font-anton text-white mb-2 uppercase">{release.title}</h3>
                      <p className="text-gray-400 font-montserrat font-light">{release.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quotes */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <h2 className="text-2xl font-anton text-white mb-6 uppercase">Cytaty do Mediów</h2>
                <div className="space-y-8">
                  {quotes.map((quote, index) => (
                    <div key={index} className="relative">
                      <div className="flex items-start space-x-4">
                        <Quote className="h-8 w-8 text-brand-green/50 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <blockquote className="text-gray-300 font-montserrat font-light leading-relaxed mb-4 italic">
                            "{quote.text}"
                          </blockquote>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white font-montserrat font-medium">{quote.author}</p>
                              <p className="text-sm text-gray-400 font-montserrat font-light">{quote.context}</p>
                            </div>
                            <button
                              onClick={() => copyToClipboard(quote.text, `quote-${index}`)}
                              className="flex items-center space-x-2 text-brand-green hover:text-brand-green-light transition-colors"
                            >
                              {copiedText === `quote-${index}` ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <h2 className="text-2xl font-anton text-white mb-6 uppercase">Social Media</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {socialLinks.map((social, index) => (
                    <div key={index} className="text-center">
                      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/30 hover:border-brand-green/30 transition-colors">
                        <h3 className="text-white font-anton text-sm uppercase mb-2">{social.platform}</h3>
                        <p className="text-brand-green font-montserrat font-medium text-sm mb-1">{social.url}</p>
                        <p className="text-gray-400 font-montserrat font-light text-xs">{social.followers} obserwujących</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact Information */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <h2 className="text-2xl font-anton text-white mb-6 uppercase">Kontakt Prasowy</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-anton text-white mb-3 uppercase">Anna Hawryluk-Wiraszka</h3>
                    <p className="text-brand-green font-montserrat font-medium mb-4">Founder & CEO</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-brand-green" />
                        <a href="mailto:kontakt@powerskills.ai" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">
                          kontakt@powerskills.ai
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-brand-green" />
                        <span className="text-gray-300 font-montserrat font-light">
                          Numer telefonu dostępny na żądanie
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-brand-green" />
                        <span className="text-gray-300 font-montserrat font-light">Szczecin, Poland</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Downloadable Materials */}
              <div className="bg-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
                <h2 className="text-2xl font-anton text-white mb-6 uppercase">Materiały do Pobrania</h2>
                <div className="space-y-6">
                  {downloadableAssets.map((category, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-anton text-white mb-3 uppercase">{category.category}</h3>
                      <div className="space-y-2">
                        {category.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700/30 hover:border-brand-green/30 transition-colors group cursor-pointer">
                            <div className="flex items-center space-x-3">
                              {item.format === 'PDF' ? <FileText className="h-4 w-4 text-red-400" /> :
                               item.format === 'SVG' || item.format === 'PNG' || item.format === 'JPG' ? <Image className="h-4 w-4 text-blue-400" /> :
                               <Video className="h-4 w-4 text-green-400" />}
                              <div>
                                <p className="text-gray-300 font-montserrat font-light text-sm">{item.name}</p>
                                <p className="text-gray-500 font-montserrat font-light text-xs">{item.size} • {item.format}</p>
                              </div>
                            </div>
                            <Download className="h-4 w-4 text-gray-400 group-hover:text-brand-green transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-brand-green/10 rounded-xl border border-brand-green/20">
                  <p className="text-brand-green font-montserrat font-medium text-sm mb-2">📎 Kompletny Press Kit</p>
                  <p className="text-gray-300 font-montserrat font-light text-xs">
                    Pobierz wszystkie materiały w jednym archivum ZIP
                  </p>
                  <button className="mt-3 w-full bg-brand-green hover:bg-brand-green-dark text-white py-2 px-4 rounded-lg font-montserrat font-medium text-sm transition-colors">
                    Pobierz Press Kit (12.5 MB)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PressPage;