import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaPython } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiBootstrap, SiJsonwebtokens, SiCplusplus } from 'react-icons/si'

const Projects = () => {
  const projects = [
    {
      title: 'Shopping Cart – E-Commerce Platform',
      description: 'Built a fully functional, hosted e-commerce application with complete frontend, backend, and database integration, improving overall user interaction by 35%. Implemented JWT-based secure authentication, increasing session security and checkout reliability by 40%. Developed product browsing, cart management, and purchase workflows, reducing checkout time by 30%.',
      image: '/project1.jpg',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      icons: [FaReact, FaNodeJs, SiExpress, SiMongodb, SiJsonwebtokens],
      github: 'https://github.com/AlokKumarMERN/EcommerceHostedWebsite',
      live: 'https://alokgeneralstoreshop.vercel.app',
      featured: true,
      date: "Nov' 25",
    },
    {
      title: 'Save Life – Hospital Management Website',
      description: 'Architected a full-stack hospital management system with secure user authentication (email + Google login), ensuring 100% data protection. Orchestrated modular dashboards and interactive wellness sections (self-care, stress management, healthy diet, exercise), driving a 40% rise in user engagement. Introduced community-driven features such as blogs and feedback management, resulting in 30% growth in user participation.',
      image: '/project2.jpg',
      tags: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Bootstrap'],
      icons: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss, SiBootstrap],
      github: 'https://github.com/AlokKumarMERN/HospitalManagementSystem',
      live: '#',
      featured: true,
      date: "Jul' 25",
    },
    {
      title: 'ChitChat – Chat Application in C++',
      description: 'Designed a console-based chat system with account setup and auto-username generation, reducing setup time by 30%. Implemented delivery queues with status tracking (Sent, Delivered, Seen), achieving 95% accuracy. Added conversation history and validation checks, improving reliability by 40%.',
      image: '/project3.jpg',
      tags: ['C++', 'OOP', 'Data Structures', 'STL'],
      icons: [SiCplusplus],
      github: 'https://github.com/AlokKumarMERN/ChitChat',
      live: '#',
      featured: true,
      date: "May' 25",
    },
  ]

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">
            My Work
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Featured Projects */}
        <div className="space-y-12 mb-16">
          {projects.filter(p => p.featured).map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Project Image */}
              <div className="flex-1 w-full">
                <div className="relative group overflow-hidden rounded-2xl">
                  <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <div className="text-6xl font-display font-bold text-white/20">
                      {project.title.split(' ')[0]}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-200 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg text-white text-sm hover:bg-white/20 transition-colors"
                    >
                      <FaGithub /> Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500 rounded-lg text-white text-sm hover:bg-blue-600 transition-colors"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="flex-1 w-full">
                <span className="text-blue-400 text-sm font-medium">Featured Project</span>
                <h4 className="text-2xl md:text-3xl font-display font-bold text-white mt-2 mb-4">
                  {project.title}
                </h4>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                {/* Tech Icons */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.icons.map((Icon, iconIndex) => (
                    <div
                      key={iconIndex}
                      className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <Icon size={20} />
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm rounded-full border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/AlokKumarMERN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            <FaGithub size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
