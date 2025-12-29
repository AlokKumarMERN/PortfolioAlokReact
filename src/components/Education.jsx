import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaCertificate, FaAward, FaExternalLinkAlt } from 'react-icons/fa'

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Lovely Professional University',
      location: 'Phagwara, Punjab',
      duration: "Aug' 24 – Present",
      description: 'Pursuing Master of Computer Application with focus on Advanced Programming, Software Engineering, Database Management, and Web Technologies.',
      grade: 'CGPA: 8.2',
      current: true,
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Babasaheb Bhimrao Ambedkar Bihar University',
      location: 'Motihari, Bihar',
      duration: "Jul' 19 – Apr' 23",
      description: 'Completed Bachelor of Computer Application with strong foundation in Computer Science fundamentals, Programming, and Software Development.',
      grade: 'Percentage: 82.44%',
      current: false,
    },
    {
      degree: 'Intermediate (12th)',
      institution: 'Bihar School Examination Board Patna',
      location: 'Gopalganj, Bihar',
      duration: "Apr' 17 – Mar' 19",
      description: 'Completed higher secondary education with Science stream.',
      grade: 'Percentage: 65.60%',
      current: false,
    },
    {
      degree: 'Matriculation (10th)',
      institution: 'Bihar School Examination Board Patna',
      location: 'Gopalganj, Bihar',
      duration: "Apr' 16 – Mar' 17",
      description: 'Completed secondary education with strong academic foundation.',
      grade: 'Percentage: 63.40%',
      current: false,
    },
  ]

  const certifications = [
    {
      title: 'Learn Python from Scratch',
      issuer: 'CodeWithHarry',
      date: "Nov' 25",
      icon: FaCertificate,
      link: 'https://drive.google.com/file/d/1c-5gYWJVuKhsX00lqjq0yJVwEDVJ7hq1/view',
    },
    {
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      date: "Jul' 25",
      icon: FaCertificate,
      link: 'https://drive.google.com/file/d/1krYjKOUxep2RfYZIpPlpl9aPtNi0et_9/view',
    },
    {
      title: 'The Git & Github Bootcamp',
      issuer: 'Udemy',
      date: "Jun' 25",
      icon: FaCertificate,
      link: 'https://drive.google.com/file/d/1fMT6tM9BNOt36U30hiRS8R8ip-pMtx71/view',
    },
    {
      title: 'MERN Stack Development',
      issuer: '4achievers',
      date: "Jun' 24",
      icon: FaCertificate,
      link: 'https://drive.google.com/file/d/16XqD-aiweoulvd4LXvHrWQqhtqFYRQAc/view',
    },
  ]

  return (
    <section id="education" className="py-20 lg:py-32 relative bg-dark-100/50">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">
            My Journey
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Education & <span className="text-gradient">Certifications</span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My academic background and professional certifications that have shaped my skills.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <h4 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-blue-400" />
              Education
            </h4>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-12">
                    {/* Timeline Dot */}
                    <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      edu.current 
                        ? 'bg-gradient-to-br from-blue-500 to-purple-500 animate-pulse' 
                        : 'bg-dark-100 border-2 border-blue-500/50'
                    }`}>
                      <FaGraduationCap className="text-white text-sm" />
                    </div>

                    {/* Card */}
                    <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                      edu.current 
                        ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30' 
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}>
                      {edu.current && (
                        <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full mb-3">
                          Currently Pursuing
                        </span>
                      )}
                      <h5 className="text-xl font-semibold text-white mb-2">{edu.degree}</h5>
                      <p className="text-blue-400 font-medium mb-3">{edu.institution}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt className="text-gray-500" />
                          {edu.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaMapMarkerAlt className="text-gray-500" />
                          {edu.location}
                        </span>
                      </div>
                      
                      <p className="text-gray-400 text-sm leading-relaxed mb-3">
                        {edu.description}
                      </p>
                      
                      <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 text-sm rounded-full">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
              <FaAward className="text-purple-400" />
              Certifications
            </h4>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <a
                  key={index}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:-translate-x-2 flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <cert.icon className="text-purple-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors flex items-center gap-2">
                      {cert.title}
                      <FaExternalLinkAlt className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h5>
                    <p className="text-gray-400 text-sm">{cert.issuer}</p>
                    <span className="text-gray-500 text-xs">{cert.date}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Skills Highlight */}
            <div className="mt-8 p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20">
              <h5 className="text-lg font-semibold text-white mb-4">Key Achievements</h5>
              <ul className="space-y-3">
                {[
                  "Published Research Paper | AMIEE (Apr' 25)",
                  "Winning team member in Agile activity | 4achievers (May' 24)",
                  "2nd Position in Cyberanya Competition | L.N.D College (Sep' 22)",
                  'Built multiple Full Stack MERN applications',
                ].map((achievement, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
