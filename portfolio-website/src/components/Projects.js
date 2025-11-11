import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Modern responsive website with React',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&h=500&fit=crop',
      tags: ['React', 'Tailwind', 'JavaScript'],
    },
    {
      id: 2,
      title: 'Mobile App Design',
      description: 'UI/UX design for mobile application',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=500&fit=crop',
      tags: ['UI/UX', 'Figma', 'Design'],
    },
    {
      id: 3,
      title: 'Brand Identity',
      description: 'Complete branding package for startup',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
      tags: ['Branding', 'Logo', 'Design'],
    },
    {
      id: 4,
      title: 'E-commerce Platform',
      description: 'Full-stack online shopping website',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=500&fit=crop',
      tags: ['Full-stack', 'Node.js', 'MongoDB'],
    },
    {
      id: 5,
      title: 'Animation Project',
      description: '2D animation for promotional video',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&h=500&fit=crop',
      tags: ['Animation', 'Motion', 'Graphics'],
    },
    {
      id: 6,
      title: 'Photography Portfolio',
      description: 'Professional photography showcase',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=500&h=500&fit=crop',
      tags: ['Photography', 'Portfolio', 'Art'],
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-gray-900 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of diverse projects showcasing various skills and creative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl bg-gray-800 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-600/20 text-blue-400 text-xs rounded-full border border-blue-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
