import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('muse');

  const musePhotos = [
    {
      id: 1,
      title: 'Porto Muse 1',
      description: 'Model photoshoot session',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1000&fit=crop'
    },
    {
      id: 2,
      title: 'Porto Muse 2',
      description: 'Fashion photography',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop'
    },
    {
      id: 3,
      title: 'Porto Muse 3',
      description: 'Portrait session',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop'
    },
    {
      id: 4,
      title: 'Porto Muse 4',
      description: 'Studio photography',
      image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1000&fit=crop'
    },
    {
      id: 5,
      title: 'Porto Muse 5',
      description: 'Outdoor session',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop'
    },
    {
      id: 6,
      title: 'Porto Muse 6',
      description: 'Creative portrait',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1000&fit=crop'
    }
  ];

  const editingResults = [
    {
      id: 1,
      title: 'Color Grading',
      description: 'Professional color correction and grading',
      image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Retouching',
      description: 'Advanced skin retouching',
      image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Composite',
      description: 'Creative photo manipulation',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Enhancement',
      description: 'Photo enhancement and cleanup',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      title: 'Artistic Edit',
      description: 'Creative artistic editing',
      image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      title: 'Commercial',
      description: 'Commercial product editing',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'Brand Campaign 2024',
      description: 'Complete brand photography campaign',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Fashion Editorial',
      description: 'Magazine editorial photoshoot',
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Product Photography',
      description: 'E-commerce product shots',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Wedding Portfolio',
      description: 'Wedding photography collection',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      title: 'Corporate Headshots',
      description: 'Professional business portraits',
      category: 'Corporate',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      title: 'Lifestyle Series',
      description: 'Lifestyle photography project',
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800&h=600&fit=crop'
    }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'muse':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {musePhotos.map((photo) => (
              <div key={photo.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-[4/5] overflow-hidden bg-gray-200">
                  <img 
                    src={photo.image} 
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{photo.title}</h3>
                    <p className="text-sm text-gray-200">{photo.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'editing':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {editingResults.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-200">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'projects':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span className="inline-block px-3 py-1 bg-blue-500 rounded-full text-xs font-semibold mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-4xl font-bold text-white mb-2">
                My Portfolio
              </h1>
              <p className="text-gray-400">Photography & Editing Showcase</p>
            </div>
            <nav className="flex gap-2">
              <button
                onClick={() => setActiveTab('muse')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'muse'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Porto Muse
              </button>
              <button
                onClick={() => setActiveTab('editing')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'editing'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Editing Results
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'projects'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Projects
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {activeTab === 'muse' && 'Porto Muse Collection'}
            {activeTab === 'editing' && 'Editing Portfolio'}
            {activeTab === 'projects' && 'Featured Projects'}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {activeTab === 'muse' && 'Explore my collection of model photography and portrait sessions'}
            {activeTab === 'editing' && 'Professional photo editing and retouching work'}
            {activeTab === 'projects' && 'Complete photography projects across various categories'}
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="pb-20 px-6">
        <div className="container mx-auto">
          {renderContent()}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-gray-700 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2024 My Portfolio. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <button onClick={() => window.open('https://instagram.com', '_blank')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Instagram</button>
            <button onClick={() => window.open('https://behance.net', '_blank')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Behance</button>
            <button onClick={() => window.location.href='mailto:contact@example.com'} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
