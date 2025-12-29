import { FaCode, FaServer, FaDatabase, FaMobile } from 'react-icons/fa'

const About = () => {
  const services = [
    {
      icon: FaCode,
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces with React.js, Next.js, and Tailwind CSS.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaServer,
      title: 'Backend Development',
      description: 'Creating robust APIs and server-side applications with Node.js, Express.js, and Python.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaDatabase,
      title: 'Database Management',
      description: 'Designing and managing databases with MongoDB, MySQL, and PostgreSQL.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: FaMobile,
      title: 'Full Stack Solutions',
      description: 'End-to-end development of web applications with modern tech stack.',
      color: 'from-green-500 to-teal-500',
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">
            About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Know Me <span className="text-gradient">Better</span>
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm <span className="text-white font-semibold">Alok Kumar</span>, a passionate Full Stack MERN Developer 
              currently pursuing Master of Computer Application (MCA) at Lovely Professional University, Phagwara 
              with a CGPA of 8.2. I specialize in building modern, scalable web applications.
            </p>
            <p className="text-gray-400 leading-relaxed">
              With expertise in React.js, Node.js, Express.js, MongoDB, and RESTful APIs, I've developed 
              fully functional e-commerce platforms with JWT authentication, hospital management systems with 
              secure authentication, and console-based chat applications using C++ and OOP concepts.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I'm proficient in C++, Java, JavaScript, Python, SQL, and have strong foundations in 
              Data Structures & Algorithms, Object-Oriented Programming, SDLC, and Agile Methodology. 
              I'm a published researcher and award-winning developer actively seeking opportunities to contribute.
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { label: 'Name', value: 'Alok Kumar' },
                { label: 'Email', value: 'connect2alokgupta@gmail.com' },
                { label: 'Location', value: 'Phagwara, Punjab, India' },
                { label: 'Phone', value: '+91 8051697438' },
              ].map((info, index) => (
                <div key={index} className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-gray-500 text-sm">{info.label}</p>
                  <p className="text-white font-medium truncate">{info.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '10+', label: 'Projects Completed' },
              { number: '5+', label: 'Technologies' },
              { number: '3+', label: 'Years Learning' },
              { number: '100%', label: 'Dedication' },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-white/10 text-center hover:border-blue-500/50 transition-all duration-300 group"
              >
                <h4 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </h4>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="text-white text-2xl" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{service.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
