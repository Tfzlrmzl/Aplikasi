import React from 'react';

const PortoEditing = () => {
  const editingItems = [
    {
      id: 1,
      title: 'Video Edit 1',
      description: 'Cinematic travel vlog',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=500&h=500&fit=crop',
    },
    {
      id: 2,
      title: 'Video Edit 2',
      description: 'Product commercial',
      image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=500&h=500&fit=crop',
    },
    {
      id: 3,
      title: 'Video Edit 3',
      description: 'Music video production',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&h=500&fit=crop',
    },
    {
      id: 4,
      title: 'Video Edit 4',
      description: 'Documentary editing',
      image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=500&h=500&fit=crop',
    },
    {
      id: 5,
      title: 'Video Edit 5',
      description: 'Social media content',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=500&h=500&fit=crop',
    },
    {
      id: 6,
      title: 'Video Edit 6',
      description: 'Event highlights reel',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=500&fit=crop',
    },
  ];

  return (
    <section id="porto-editing" className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Porto <span className="text-blue-500">Editing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional video editing work showcasing creativity and technical expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {editingItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl bg-gray-800 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortoEditing;
