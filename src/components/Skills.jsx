import { 
  FaReact, FaNodeJs, FaPython, FaDatabase, FaGitAlt, FaHtml5, FaCss3Alt, FaJs,
  FaGithub, FaCode, FaJava, FaAws
} from 'react-icons/fa'
import { 
  SiMongodb, SiExpress, SiTailwindcss, SiCplusplus, 
  SiMysql, SiSelenium, SiJsonwebtokens
} from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C++', icon: SiCplusplus, level: 85, color: '#00599C' },
        { name: 'Java', icon: FaJava, level: 80, color: '#ED8B00' },
        { name: 'JavaScript', icon: FaJs, level: 90, color: '#F7DF1E' },
        { name: 'Python', icon: FaPython, level: 78, color: '#3776AB' },
        { name: 'SQL', icon: FaDatabase, level: 82, color: '#336791' },
      ],
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'React.js', icon: FaReact, level: 92, color: '#61DAFB' },
        { name: 'Node.js', icon: FaNodeJs, level: 88, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, level: 88, color: '#ffffff' },
        { name: 'HTML5', icon: FaHtml5, level: 95, color: '#E34F26' },
        { name: 'CSS3', icon: FaCss3Alt, level: 90, color: '#1572B6' },
        { name: 'JWT', icon: SiJsonwebtokens, level: 85, color: '#000000' },
        { name: 'RESTful APIs', icon: FaCode, level: 90, color: '#FF6C37' },
      ],
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 88, color: '#47A248' },
        { name: 'MS SQL Server', icon: FaDatabase, level: 75, color: '#CC2927' },
        { name: 'Git', icon: FaGitAlt, level: 90, color: '#F05032' },
        { name: 'GitHub', icon: FaGithub, level: 92, color: '#ffffff' },
        { name: 'AWS', icon: FaAws, level: 70, color: '#FF9900' },
        { name: 'Selenium', icon: SiSelenium, level: 72, color: '#43B02A' },
      ],
    },
    {
      title: 'Development Concepts',
      skills: [
        { name: 'DSA', icon: FaCode, level: 85, color: '#9333EA' },
        { name: 'OOP', icon: FaCode, level: 88, color: '#3B82F6' },
        { name: 'SDLC', icon: FaCode, level: 82, color: '#10B981' },
        { name: 'Agile', icon: FaCode, level: 80, color: '#F59E0B' },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 lg:py-32 relative bg-dark-100/50">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">
            My Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Technical <span className="text-gradient">Expertise</span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiencies across various technologies and tools.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <h4 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                {category.title}
              </h4>
              
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon 
                          className="text-xl transition-transform duration-300 group-hover:scale-125" 
                          style={{ color: skill.color }} 
                        />
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-dark-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Icons */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8">Technologies I work with</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: FaReact, color: '#61DAFB', name: 'React' },
              { icon: FaNodeJs, color: '#339933', name: 'Node.js' },
              { icon: SiMongodb, color: '#47A248', name: 'MongoDB' },
              { icon: SiExpress, color: '#ffffff', name: 'Express' },
              { icon: FaJs, color: '#F7DF1E', name: 'JavaScript' },
              { icon: SiCplusplus, color: '#00599C', name: 'C++' },
              { icon: FaJava, color: '#ED8B00', name: 'Java' },
              { icon: FaGitAlt, color: '#F05032', name: 'Git' },
            ].map((tech, index) => (
              <div
                key={index}
                className="group flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              >
                <tech.icon 
                  className="text-3xl group-hover:scale-125 transition-transform duration-300" 
                  style={{ color: tech.color }} 
                />
                <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
