
'use client'

import { Button } from "./../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./../components/ui/card"
import Link from "next/link"



import { Badge } from "./../components/ui/badge-cool"
import { Github, FileUser ,Linkedin, Mail, Phone, Globe, Award, BookOpen, Code, MapPin, Calendar, ExternalLink, Briefcase, GraduationCap, User, ChevronDown, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function PortfolioIOS() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY;
      const offset = window.innerHeight * 0.1; // Adjust offset as needed
      window.scrollTo({
        top: top - offset,
        behavior: 'smooth',
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-system">
      <style jsx global>{`
        .font-system {
          font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .font-sf-pro {
          font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
        }
        
        .font-sf-text {
          font-family: 'SF Pro Text', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-gray-950/50 dark:to-gray-950"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        
        <div className="relative container mx-auto px-6 text-center space-y-8">
          {/* iOS-style Profile */}
          <div 
            className="mx-auto w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 dark:from-gray-100 dark:to-gray-200 rounded-full flex items-center justify-center text-white dark:text-gray-900 text-2xl font-light shadow-xl shadow-gray-900/20"
            style={{ transform: `translateY(${scrollY * -0.1}px)` }}
          >
            <User className="w-8 h-8" />
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-sf-pro font-light tracking-tight text-gray-900 dark:text-gray-100">
                Gowtham Kumar Vulluri
              </h1>
              <div className="flex items-center justify-center gap-2">
                <Badge variant="dot" size="lg" className="font-sf-text">
                  <Sparkles className="w-3 h-3 mr-1.5" />
                  Full Stack Developer
                </Badge>
              </div>
              <p className="text-lg font-sf-text font-light text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
                Crafting exceptional digital experiences with modern technologies
              </p>
            </div>

            {/* iOS-style Contact Links */}
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Link href="mailto:gowthamkumarvulluri@gmail.com">
                <Button variant="ghost" size="sm" className="font-sf-text text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </Link>
              <Link href="https://linkedin.com/in/gowthamkumarvulluri" target="_blank">
                <Button variant="ghost" size="sm" className="font-sf-text text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
              </Link>
              <Link href="https://github.com/gowtham-prog" target="_blank">
                <Button variant="ghost" size="sm" className="font-sf-text text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
              </Link>
              
              <Link href="https://drive.google.com/file/d/1CPL08QPt5rVvzEs9Rq7XmqMLCj9TX6Z2/view" target="_blank">
                <Button variant="ghost" size="sm" className="font-sf-text text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
                  <FileUser className="w-4 h-4 mr-2" />
                  Resume
                </Button>
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button 
            onClick={() => scrollToSection('experience')}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors animate-bounce"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </section>

      <div className="container mx-auto px-6 space-y-24 pb-24">
        {/* Experience Section */}
        <section id="experience" className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-sf-pro font-light text-gray-900 dark:text-gray-100">Experience & Projects</h2>
            <div className="w-12 h-px bg-gray-300 dark:bg-gray-700 mx-auto" />
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="group">
              <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                        Full Stack Developer
                      </CardTitle>
                      <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                        TryOn Labs • Jul 2023 – Present
                      </CardDescription>
                    </div>
                    {/* <Badge variant="success" size="sm" className="font-sf-text">
                      Current
                    </Badge> */}
                    <Link href="https://playground.tryonlabs.ai/" target="_blank">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>

                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm font-sf-text text-gray-700 dark:text-gray-300">
                    <li>
                      • Engineered and launched scalable web components within Playground By TryOnLabs and TryOn AI projects
                    </li>
                    <li>
                      • Integrated the Cashfree payment gateway singlehandedly, ensuring seamless payment processing.
                    </li>
                    <li>
                      • Leveraged Django, React, Shopify API, Docker, and AWS EC2 to develop secure, scalable web applications
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="group">
              <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                        Shopify Developer
                      </CardTitle>
                      <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                        VideoIt • Jul 2024 – Nov 2024
                      </CardDescription>
                    </div>
                    {/* <Badge variant="warning" size="sm" className="font-sf-text">
                      Freelance
                    </Badge> */}
                    <Link href="https://videoit.io" target="_blank">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm font-sf-text text-gray-700 dark:text-gray-300">
                    <li>• Constructed and optimized a Shopify-based video shopping platform</li>
                    <li>• Enhanced video streaming performance by through HLS (HTTP Live Streaming) integration</li>
                    {/* <li>• Revamped website animations and transitions for a more fluid shopping experience</li> */}
                    <li>• Leveraged Liquid, Shopify API, JavaScript, and CSS to customize themes</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="group">
              <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                        Vue/Nuxt Developer
                      </CardTitle>
                      <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                        Gawx.ai • Jan 2025 – Mar 2025
                      </CardDescription>
                    </div>
                    {/* <Badge variant="warning" size="sm" className="font-sf-text">
                      Freelance
                    </Badge> */}
                    <Link href="https://gawx.ai/" target="_blank">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm font-sf-text text-gray-700 dark:text-gray-300">
                    <li>• Built Gawx AI, empowering data scientists to work smarter, faster, and with less friction</li>
                    {/* <li>• Constructing minimalistic Vue/Nuxt-based data cleaning platform</li> */}
                    <li>• Designed initial MVP for <Link href="https://poc.gawx.ai/" target="_blank"><span className="underline">poc.gawx.ai</span></Link> with dynamic charts and analytics tables to visualize structured datasets</li>
                    <li>• Leveraged Vue, Nuxt, JavaScript, and CSS to optimize user experience</li>
                    
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="group">
              <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                        Backend Developer
                      </CardTitle>
                      <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                        Bryckel.ai – Real Estate Platform • May 2025 – July 2025
                      </CardDescription>
                    </div>
                    {/* <Badge variant="warning" size="sm" className="font-sf-text">
                      Freelance
                    </Badge> */}
                    <Link href="https://bryckel.ai/" target="_blank">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                

                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm font-sf-text text-gray-700 dark:text-gray-300">
<li>• Backend Developer for an AI-driven document intelligence platform enabling automated lease abstraction, audits, and due diligence.</li>
                    <li>• Engineered a Role-Based Access Control (RBAC) system, decreasing privilege escalation incidents and
improving data security.</li>
                    <li>• Engineered a scalable data pipeline integrating the Rent Manager 12 API to synchronize listings and leases.</li>
                  </ul>
                </CardContent>
              </Card>
            
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-sf-pro font-light text-gray-900 dark:text-gray-100">Skills</h2>
            <div className="w-12 h-px bg-gray-300 dark:bg-gray-700 mx-auto" />
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60">
              <CardContent className="p-8">
                <div className="grid gap-8 md:grid-cols-3">
                  <div className="space-y-4">
                    <h3 className="text-sm font-sf-pro font-medium text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                      Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Python",
                        "JavaScript",
                        "TypeScript",
                        "C++",
                        "SQL"
                      ].map((skill, index) => (
                        <Badge 
                          key={skill} 
                          variant={index % 2 === 0 ? "default" : "purple"} 
                          size="sm" 
                          className="font-sf-text"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-sf-pro font-medium text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                      Frameworks
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Django",
                        "React.js",
                        "Next.js",
                        "Vue.js",
                        "Node.js",
                        "Express.js",
                        "Redux",
                        "TailwindCSS"
                      ].map((skill, index) => (
                        <Badge 
                          key={skill} 
                          variant={index % 3 === 0 ? "success" : index % 3 === 1 ? "info" : "purple"} 
                          size="sm" 
                          className="font-sf-text"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-sf-pro font-medium text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                      Tools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Docker",
                        "Git",
                        "AWS",
                        "CI/CD",
                        "NGINX",
                        "PM2",
                        "Redis",
                        "Celery",
                        "Postman",
                        "JWT",
                        "OAuth 2.0",
                        "Azure DevOps"
                      ].map((skill, index) => (
                        <Badge 
                          key={skill} 
                          variant={index % 2 === 0 ? "glass" : "minimal"} 
                          size="sm" 
                          className="font-sf-text"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Projects Section */}
        {/* <section id="projects" className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-sf-pro font-light text-gray-900 dark:text-gray-100">Projects</h2>
            <div className="w-12 h-px bg-gray-300 dark:bg-gray-700 mx-auto" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto">
            <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                    Playground by TryOnLabs
                  </CardTitle>
                  <Link href="https://playground.tryonlabs.ai/" target="_blank">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-sf-text text-gray-600 dark:text-gray-400 leading-relaxed">
                  Interactive AI platform for virtual garment try-ons and model generation, serving 600+ users.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Redux", "Django", "TailwindCSS"].map((tech, index) => (
                    <Badge 
                      key={tech} 
                      variant={index % 2 === 0 ? "dot" : "glass"} 
                      size="sm" 
                      className="font-sf-text"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                    TryOn AI Extension
                  </CardTitle>
                  <Link href="https://apps.shopify.com/tryonlabs-tryon-app" target="_blank">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-sf-text text-gray-600 dark:text-gray-400 leading-relaxed">
                  Virtual try-on solution for fashion brands, serving 50+ merchants with improved satisfaction.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Shopify API", "TailwindCSS", "Liquid"].map((tech, index) => (
                    <Badge 
                      key={tech} 
                      variant={index % 2 === 0 ? "success" : "info"} 
                      size="sm" 
                      className="font-sf-text"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                    VideoIt Platform
                  </CardTitle>
                  <Link href="https://videoit.io/" target="_blank">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-sf-text text-gray-600 dark:text-gray-400 leading-relaxed">
                  Video shopping platform with HLS streaming, serving 1000+ users with enhanced performance.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Shopify", "JavaScript", "HLS", "CSS"].map((tech, index) => (
                    <Badge 
                      key={tech} 
                      variant={index % 2 === 0 ? "warning" : "purple"} 
                      size="sm" 
                      className="font-sf-text"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                    Medical Recommendation
                  </CardTitle>
                  <Link href="https://github.com/gowtham-prog/major_project" target="_blank">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-sf-text text-gray-600 dark:text-gray-400 leading-relaxed">
                  Symptom-based disease detection system with 80% diagnostic accuracy.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Django", "MySQL", "JavaScript", "REST API"].map((tech, index) => (
                    <Badge 
                      key={tech} 
                      variant={index % 2 === 0 ? "destructive" : "default"} 
                      size="sm" 
                      className="font-sf-text"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section> */}

        {/* Education & Certifications */}
        <section id="education" className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-sf-pro font-light text-gray-900 dark:text-gray-100">Education</h2>
            <div className="w-12 h-px bg-gray-300 dark:bg-gray-700 mx-auto" />
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                      Gayatri Vidya Parishad College of Engineering
                    </CardTitle>
                    <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                      B.Tech, Computer Science • 2019-2023
                    </CardDescription>
                  </div>
                  <Badge variant="info" size="sm" className="font-sf-text">
                    CGPA: 7.17
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Link href="https://www.hackerrank.com/certificates/2e57d67850b9" target="_blank">
                <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500 cursor-pointer">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                          Python Certification
                        </CardTitle>
                        <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                          HackerRank
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="success" size="sm" className="font-sf-text">
                          Certified
                        </Badge>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>

              <Link href="https://www.hackerrank.com/certificates/abfd67044b27" target="_blank">
                <Card className="group border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-900/60 hover:bg-white dark:hover:bg-gray-900 transition-all duration-500 cursor-pointer">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-sf-pro font-medium text-gray-900 dark:text-gray-100">
                          Problem Solving
                        </CardTitle>
                        <CardDescription className="font-sf-text text-gray-600 dark:text-gray-400">
                          HackerRank
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="purple" size="sm" className="font-sf-text">
                          Certified
                        </Badge>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-200/60 dark:border-gray-800/60 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-sf-text text-gray-500 dark:text-gray-500">
              © {new Date().getFullYear()} Gowtham Kumar Vulluri
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
