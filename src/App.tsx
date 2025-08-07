import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-scroll";
import "./styles/background.css";
import TypeWriter from "./components/TypeWriter";

function App() {
  return (
    <div className="min-h-screen cyber-bg">
      <div className="robot-silhouette" />
      <div className="robot-bg-1">
        {/* Simple robot SVG left */}
        <svg viewBox="0 0 200 200" fill="none">
          <rect
            x="40"
            y="80"
            width="120"
            height="80"
            rx="24"
            fill="#00ffe7"
            opacity="0.2"
          />
          <rect
            x="70"
            y="40"
            width="60"
            height="60"
            rx="20"
            fill="#ffb800"
            opacity="0.2"
          />
          <circle cx="70" cy="120" r="10" fill="#fff" opacity="0.3" />
          <circle cx="130" cy="120" r="10" fill="#fff" opacity="0.3" />
          <rect
            x="90"
            y="140"
            width="20"
            height="10"
            rx="5"
            fill="#fff"
            opacity="0.2"
          />
        </svg>
      </div>
      <div className="robot-bg-2">
        {/* Simple robot SVG right */}
        <svg viewBox="0 0 120 120" fill="none">
          <rect
            x="20"
            y="40"
            width="80"
            height="60"
            rx="18"
            fill="#00ffe7"
            opacity="0.2"
          />
          <rect
            x="40"
            y="20"
            width="40"
            height="40"
            rx="12"
            fill="#ffb800"
            opacity="0.2"
          />
          <circle cx="40" cy="80" r="7" fill="#fff" opacity="0.3" />
          <circle cx="80" cy="80" r="7" fill="#fff" opacity="0.3" />
          <rect
            x="55"
            y="95"
            width="10"
            height="7"
            rx="3"
            fill="#fff"
            opacity="0.2"
          />
        </svg>
      </div>
      {/* Navigation */}
      <nav className="fixed w-full bg-primary/80 backdrop-blur-md z-50 border-b border-secondary/20 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
              className="text-2xl font-bold neon-text font-mono"
            >
              {/* Optionally add a logo or initials here */}
            </motion.div>
            <div className="flex flex-wrap justify-center space-x-8">
              {[
                "home",
                "about",
                "skills",
                "education",
                "projects",
                "contact",
              ].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + idx * 0.07,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="inline-block"
                >
                  <Link
                    to={item}
                    spy={true}
                    smooth={true}
                    duration={500}
                    className="nav-link font-mono text-sm md:text-base"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="section-padding min-h-screen flex items-center justify-center relative overflow-visible"
      >
        {/* --- Extra robots and effects --- */}
        <div className="absolute left-8 top-20 z-10 opacity-20 animate-floatX">
          <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
            <rect
              x="20"
              y="30"
              width="50"
              height="30"
              rx="10"
              fill="#00ffe7"
              opacity="0.3"
            />
            <circle cx="45" cy="45" r="12" fill="#ffd369" opacity="0.3" />
            <rect
              x="38"
              y="60"
              width="14"
              height="8"
              rx="4"
              fill="#fff"
              opacity="0.2"
            />
          </svg>
        </div>
        <div className="absolute right-12 top-36 z-10 opacity-20 animate-floatY">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <rect
              x="10"
              y="20"
              width="40"
              height="20"
              rx="7"
              fill="#00ffe7"
              opacity="0.3"
            />
            <circle cx="30" cy="30" r="8" fill="#ffd369" opacity="0.3" />
            <rect
              x="26"
              y="42"
              width="8"
              height="5"
              rx="2.5"
              fill="#fff"
              opacity="0.2"
            />
          </svg>
        </div>
        <div className="absolute left-1/2 bottom-10 z-10 opacity-30 animate-pulse-slow -translate-x-1/2">
          <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
            <ellipse
              cx="60"
              cy="20"
              rx="55"
              ry="12"
              fill="#00ffe7"
              opacity="0.12"
            />
            <ellipse
              cx="60"
              cy="20"
              rx="35"
              ry="7"
              fill="#ffd369"
              opacity="0.08"
            />
          </svg>
        </div>
        {/* --- End extra robots/effects --- */}

        <div className="container mx-auto text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
            className="max-w-3xl mx-auto glow-border p-10"
          >
            <h1 className="heading font-mono">
              <TypeWriter text="Hi, I'm " className="text-light" delay={100} />
              <TypeWriter
                text="Mohammed Adel"
                className="neon-text"
                delay={100}
              />
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 60 }}
            >
              <p className="subheading font-mono">
                <span className="text-secondary">Arduino Developer</span>
              </p>
              <p className="text-tertiary mb-8 font-mono">
                I build embedded and IoT solutions using Arduino and
                microcontrollers.
              </p>
              <div className="flex justify-center space-x-4">
                <a href="https://github.com/DevMo7md" className="social-icon">
                  <FaGithub size={28} />
                </a>
                {/* Add other social links if needed */}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-primary/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          >
            <h2 className="heading neon-text heading-underline">About Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Personal Info */}
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-secondary font-mono">Name:</span>
                    <span className="text-light">Mohammed Adel</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-secondary font-mono">Age:</span>
                    <span className="text-light">19</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-secondary font-mono">Location:</span>
                    <span className="text-light">Mansoura, Egypt</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-secondary font-mono">Email:</span>
                    <a
                      href="mailto:eng.mohammed.3ziz@gmail.com"
                      className="text-light hover:text-secondary transition-colors"
                    >
                      eng.mohammed.3ziz@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-secondary font-mono">Phone:</span>
                    <a
                      href="tel:+201271965773"
                      className="text-light hover:text-secondary transition-colors"
                    >
                      +20 127 196 5773
                    </a>
                  </div>
                  <div className="pt-4">
                    <a
                      href="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-button inline-block px-6 py-2"
                    >
                      View CV
                    </a>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <h3 className="text-xl font-mono text-secondary mb-4">Bio</h3>
                <p className="text-tertiary">
                  Hi everyone! <br />
                  My name is Mohammed Adel, an Arduino developer passionate
                  about building embedded systems and IoT projects. I specialize
                  in designing, programming, and integrating microcontrollers,
                  sensors, and actuators to create smart solutions. I enjoy
                  solving real-world problems with electronics and automation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          >
            <h2 className="heading neon-text heading-underline">Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Arduino and Embedded Skills */}
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <h3 className="text-xl font-mono text-secondary mb-4">
                  Embedded & IoT Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Arduino",
                    "C/C++",
                    "Python",
                    "ESP32",
                    "ESP8266",
                    "Sensors",
                    "IoT",
                    "Microcontrollers",
                    "PCB Design",
                    "Serial Communication",
                    "Automation",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              {/* Soft Skills */}
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <h3 className="text-xl font-mono text-secondary mb-4">
                  Soft Skills
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-light font-mono mb-2">
                      Professional Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Problem Solving",
                        "Team Collaboration",
                        "Communication",
                        "Time Management",
                        "Adaptability",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-light font-mono mb-2">Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {["English", "Arabic"].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section-padding bg-primary/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          >
            <h2 className="heading neon-text heading-underline">Education</h2>
            <div className="space-y-8">
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-xl font-mono text-secondary">
                    Robo Maker
                  </h3>
                  <span className="text-tertiary font-mono text-sm">
                    2024 - 2025
                  </span>
                </div>
                <p className="text-light font-mono mb-2">Edraak Academy</p>
                <ul className="list-disc list-inside text-tertiary text-sm mb-2">
                  <li>Robotics basics, sensors, and actuators</li>
                  <li>Hands-on Arduino robot projects</li>
                  <li>Team-based robotics challenges</li>
                </ul>
                {/* <a
                  href="https://edraak.org/certificates/robomaker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline text-sm"
                >
                  View Certificate
                </a> */}
              </div>
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-xl font-mono text-secondary">
                    Python Developing
                  </h3>
                  <span className="text-tertiary font-mono text-sm">
                    2024 - 2025
                  </span>
                </div>
                <p className="text-light font-mono mb-2">Edraak Academy</p>
                <ul className="list-disc list-inside text-tertiary text-sm mb-2">
                  <li>Python programming fundamentals</li>
                  <li>Data structures and algorithms</li>
                  <li>Applied Python in automation and IoT</li>
                </ul>
                {/* <a
                  href="https://edraak.org/certificates/python"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline text-sm"
                >
                  View Certificate
                </a> */}
              </div>
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-xl font-mono text-secondary">
                    Python (Arduino)
                  </h3>
                  <span className="text-tertiary font-mono text-sm">
                    2023 - 2024
                  </span>
                </div>
                <p className="text-light font-mono mb-2">Maaref</p>
                <ul className="list-disc list-inside text-tertiary text-sm mb-2">
                  <li>Controlling Arduino with Python</li>
                  <li>Serial communication and data logging</li>
                  <li>Mini-projects: sensors & automation</li>
                </ul>
                {/* <a
                  href="https://maaref.org/certificates/python-arduino"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline text-sm"
                >
                  View Certificate
                </a> */}
              </div>
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-xl font-mono text-secondary">
                    Arduino Programming
                  </h3>
                  <span className="text-tertiary font-mono text-sm">
                    2023 - 2024
                  </span>
                </div>
                <p className="text-light font-mono mb-2">Maaref</p>
                <ul className="list-disc list-inside text-tertiary text-sm mb-2">
                  <li>Arduino C/C++ programming</li>
                  <li>Working with sensors and actuators</li>
                  <li>Building and debugging real projects</li>
                </ul>
                {/* <a
                  href="https://maaref.org/certificates/arduino"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline text-sm"
                >
                  View Certificate
                </a> */}
              </div>
              <div className="bg-primary/60 p-8 card-modern border border-secondary/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <h3 className="text-xl font-mono text-secondary">
                    High school degree
                  </h3>
                  <span className="text-tertiary font-mono text-sm">
                    2022 - 2025
                  </span>
                </div>
                <p className="text-light font-mono mb-2">Naser High School</p>
                <ul className="list-disc list-inside text-tertiary text-sm mb-2">
                  <li>General secondary education</li>
                  <li>Focus on science and technology</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          >
            <h2 className="heading neon-text heading-underline">My Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Project 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
                className="card-modern border border-secondary/20 group"
              >
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src="/Portfolio/img/Robot_arm_car.jpg"
                    alt="Robot Arm Car"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-mono text-secondary mb-2">
                    Robot Arm Car
                  </h3>
                  <p className="text-tertiary mb-4">
                    A multi-functional Arduino robot car equipped with a robotic
                    arm. It can be remotely controlled to pick up, move, and
                    place objects, and features obstacle avoidance for
                    autonomous navigation.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["Arduino", "C++", "Sensors", "IoT", "ESP32"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-secondary/10 text-secondary rounded text-sm"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    <a
                      href="https://github.com/EngM7md1/Arm-Robot-car.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-button px-4 py-2 text-sm"
                    >
                      View Project
                    </a>
                    <a
                      href="https://github.com/EngM7md1/Arm-Robot-car.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-light transition-colors"
                    >
                      <FaGithub size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
              {/* Project 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
                className="card-modern border border-secondary/20 group"
              >
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src="/Portfolio/img/car.jpg"
                    alt="Car with remote controlling"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-mono text-secondary mb-2">
                    Car with Remote Controlling
                  </h3>
                  <p className="text-tertiary mb-4">
                    An Arduino-based smart car that can be controlled via
                    Bluetooth or RF remote. It features speed control, direction
                    change, and basic obstacle detection for interactive driving
                    experiences.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["Arduino", "C++", "Bluetooth", "RF", "Sensors"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-secondary/10 text-secondary rounded text-sm"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    {/* <a
                      href="https://github.com/DevMo7md/remote-car"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-button px-4 py-2 text-sm"
                    >
                      View Project
                    </a>
                    <a
                      href="https://github.com/DevMo7md/remote-car"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-light transition-colors"
                    >
                      <FaGithub size={20} />
                    </a> */}
                  </div>
                </div>
              </motion.div>
              {/* Project 3 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
                className="card-modern border border-secondary/20 group"
              >
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src="/Portfolio/img/drone.jpg"
                    alt="Drone"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-mono text-secondary mb-2">
                    Drone
                  </h3>
                  <p className="text-tertiary mb-4">
                    A custom-built Arduino drone project featuring wireless
                    control, real-time telemetry, and basic stabilization.
                    Designed for learning flight dynamics and embedded control
                    systems.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {[
                      "Arduino",
                      "C++",
                      "Wireless",
                      "Sensors",
                      "Flight Control",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-secondary/10 text-secondary rounded text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    {/* <a
                      href="https://github.com/DevMo7md/drone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-button px-4 py-2 text-sm"
                    >
                      View Project
                    </a>
                    <a
                      href="https://github.com/DevMo7md/drone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-light transition-colors"
                    >
                      <FaGithub size={20} />
                    </a> */}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer/Contact Section */}
      <footer
        id="contact"
        className="bg-primary/90 border-t border-secondary/20"
      >
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
              className="space-y-6 text-center"
            >
              <h2 className="heading neon-text heading-underline">
                Get In Touch
              </h2>
              <p className="text-tertiary">
                I'm currently open to new opportunities. Whether you have a
                question or just want to say hi, I'll try my best to get back to
                you!
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:eng.mohammed.3ziz@gmail.com"
                  className="flex items-center justify-center space-x-3 text-light hover:text-secondary transition-colors"
                >
                  <span className="text-secondary">Email:</span>
                  <span>eng.mohammed.3ziz@gmail.com</span>
                </a>
                <a
                  href="tel:+201271965773"
                  className="flex items-center justify-center space-x-3 text-light hover:text-secondary transition-colors"
                >
                  <span className="text-secondary">Phone:</span>
                  <span>+20 127 196 5773</span>
                </a>
                <div className="flex items-center justify-center space-x-3">
                  <span className="text-secondary">Location:</span>
                  <span className="text-light">Mansoura, Egypt</span>
                </div>
              </div>
              <div className="flex justify-center space-x-4 pt-4">
                <a href="https://github.com/DevMo7md" className="social-icon">
                  <FaGithub size={24} />
                </a>
                {/* Add other social links if needed */}
              </div>
            </motion.div>
          </div>
          <div className="mt-12 pt-8 border-t border-secondary/20 text-center">
            <p className="text-tertiary">
              © {new Date().getFullYear()} Created by Eng.Mohammed Younis. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
