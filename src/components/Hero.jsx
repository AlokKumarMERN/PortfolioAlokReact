import { FaGithub, FaLinkedin, FaTwitter, FaDownload, FaArrowDown } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-blue-400 text-sm font-medium">Available for opportunities</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
              <span className="text-white">Hi, I'm </span>
              <span className="text-gradient">Alok Kumar</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-400 font-medium mb-6">
              Full Stack MERN Developer
            </h2>
            
            <p className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Full Stack Developer skilled in React.js, Node.js, Express.js, MongoDB, and RESTful APIs. 
              Experienced in building scalable e-commerce platforms, hospital management systems, and secure applications. 
              Currently pursuing MCA at Lovely Professional University with CGPA 8.2.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <HiMail size={20} />
                Get In Touch
              </a>
              <a
                href="/Alok Kumar General_Resume On.pdf"
                download
                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaDownload size={16} />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <span className="text-gray-500 text-sm">Follow me:</span>
              <div className="flex gap-3">
                {[
                  { icon: FaGithub, href: 'https://github.com/AlokKumarMERN', label: 'GitHub' },
                  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/alok-kumar-lpu/', label: 'LinkedIn' },
                  { icon: HiMail, href: 'mailto:connect2alokgupta@gmail.com', label: 'Email' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow opacity-75 blur-sm" style={{ animationDuration: '8s' }}></div>
              
              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-1">
                <div className="w-full h-full rounded-full bg-dark-200 flex items-center justify-center overflow-hidden">
                  {/* Placeholder Avatar */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
                    <span className="text-6xl sm:text-7xl md:text-8xl font-display font-bold text-white/90"><img src="/ProfilePicOne.png" alt="AK" /></span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-dark-100 rounded-full border border-white/10 shadow-xl animate-float">
                <span className="text-sm font-medium text-white">🚀 MERN Stack</span>
              </div>
              <div className="absolute -bottom-2 -left-4 px-4 py-2 bg-dark-100 rounded-full border border-white/10 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-sm font-medium text-white">💻 Full Stack</span>
              </div>
              <div className="absolute top-1/2 -right-8 px-4 py-2 bg-dark-100 rounded-full border border-white/10 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-sm font-medium text-white">⚡ React.js</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-500 text-sm">Scroll Down</span>
          <FaArrowDown className="text-blue-500" />
        </div>
      </div>
    </section>
  )
}

export default Hero
