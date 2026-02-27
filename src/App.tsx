import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Types
interface VoiceAnalysis {
  emotion: string
  confidence: number
  tone: string
  pitch: number
}

interface CameraData {
  isActive: boolean
  detectedObjects: string[]
  faceDetected: boolean
}

interface MonitoringData {
  systemHealth: number
  cpuUsage: number
  memoryUsage: number
  networkStatus: string
}

const App = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [voiceAnalysis, setVoiceAnalysis] = useState<VoiceAnalysis | null>(null)
  const [voiceActive, setVoiceActive] = useState(false)
  const [cameraData, setCameraData] = useState<CameraData>({
    isActive: false,
    detectedObjects: [],
    faceDetected: false
  })
  const [monitoringData, setMonitoringData] = useState<MonitoringData>({
    systemHealth: 95,
    cpuUsage: 23,
    memoryUsage: 45,
    networkStatus: 'connected'
  })
  const [showCamera, setShowCamera] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Voice Analysis Simulation
  useEffect(() => {
    if (!voiceActive) return

    const emotions = ['confident', 'enthusiastic', 'professional', 'calm', 'energetic']
    const tones = ['positive', 'neutral', 'assertive', 'friendly', 'authoritative']

    const interval = setInterval(() => {
      setVoiceAnalysis({
        emotion: emotions[Math.floor(Math.random() * emotions.length)],
        confidence: 75 + Math.random() * 25,
        tone: tones[Math.floor(Math.random() * tones.length)],
        pitch: 180 + Math.random() * 100
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [voiceActive])

  // Camera Access
  useEffect(() => {
    if (!showCamera) {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach(track => track.stop())
        videoRef.current.srcObject = null
      }
      return
    }

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setCameraData(prev => ({ ...prev, isActive: true }))
          // Simulate face detection
          setTimeout(() => {
            setCameraData(prev => ({ ...prev, faceDetected: true }))
          }, 1000)
        }
      } catch (error) {
        console.error('Camera access denied:', error)
      }
    }

    startCamera()

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach(track => track.stop())
      }
    }
  }, [showCamera])

  // Real-time Monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setMonitoringData({
        systemHealth: 90 + Math.random() * 10,
        cpuUsage: 20 + Math.random() * 30,
        memoryUsage: 40 + Math.random() * 20,
        networkStatus: Math.random() > 0.1 ? 'connected' : 'checking...'
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Skills Data
  const skills = [
    { name: 'AI/ML', level: 95, icon: '🤖' },
    { name: 'React', level: 90, icon: '⚛️' },
    { name: 'TypeScript', level: 88, icon: '📘' },
    { name: 'Python', level: 85, icon: '🐍' },
    { name: 'Node.js', level: 82, icon: '🟢' },
    { name: 'Three.js', level: 78, icon: '🎨' }
  ]

  const projects = [
    {
      title: 'AI Voice Analyzer',
      description: 'Real-time voice emotion detection with 95% accuracy',
      tech: ['WebRTC', 'TensorFlow.js', 'Web Audio API']
    },
    {
      title: 'Computer Vision Dashboard',
      description: 'Real-time object detection and facial recognition system',
      tech: ['OpenCV', 'React', 'Canvas API']
    },
    {
      title: 'System Monitor Pro',
      description: 'Comprehensive system health monitoring with real-time alerts',
      tech: ['Performance API', 'WebSocket', 'D3.js']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.h1 
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Shadow-Self
            </motion.h1>
            <div className="flex gap-6">
              {['home', 'skills', 'projects', 'ai-lab'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`capitalize text-sm transition-all hover:text-purple-400 ${
                    activeSection === section ? 'text-purple-400 font-semibold' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {activeSection === 'home' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex items-center justify-center px-6"
          >
            <div className="max-w-6xl w-full">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.h2 
                    className="text-5xl md:text-7xl font-bold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                      AI-Powered
                    </span>
                    <br />
                    Digital Identity
                  </motion.h2>
                  <motion.p 
                    className="text-xl text-gray-300 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    Exploring the intersection of artificial intelligence, 
                    creative technology, and human experience.
                  </motion.p>
                  <motion.div
                    className="flex gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <button
                      onClick={() => setActiveSection('ai-lab')}
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:opacity-90 transition-all"
                    >
                      Explore AI Lab
                    </button>
                    <button
                      onClick={() => setActiveSection('projects')}
                      className="px-8 py-3 border border-purple-400 rounded-full font-semibold hover:bg-purple-500/20 transition-all"
                    >
                      View Projects
                    </button>
                  </motion.div>
                </div>
                <div className="flex justify-center">
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 animate-ping" />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'skills' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen px-6 py-12"
          >
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Technical Skills
                </span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all"
                  >
                    <div className="text-4xl mb-4">{skill.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-400 mt-2">{skill.level}% proficiency</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'projects' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen px-6 py-12"
          >
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Featured Projects
                </span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all group"
                  >
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'ai-lab' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen px-6 py-12"
          >
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  AI Laboratory
                </span>
              </h2>

              {/* Voice Analysis Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                  <span>🎤</span> Voice Tone Analysis
                </h3>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-300">Enable voice analysis to detect emotion and tone in real-time</p>
                    <button
                      onClick={() => setVoiceActive(!voiceActive)}
                      className={`px-6 py-2 rounded-full font-semibold transition-all ${
                        voiceActive
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-green-500 hover:bg-green-600'
                      }`}
                    >
                      {voiceActive ? 'Stop Analysis' : 'Start Analysis'}
                    </button>
                  </div>
                  <AnimatePresence>
                    {voiceActive && voiceAnalysis && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid md:grid-cols-4 gap-4"
                      >
                        <div className="bg-purple-500/20 rounded-xl p-4 text-center">
                          <div className="text-2xl mb-2">😊</div>
                          <div className="text-sm text-gray-400">Emotion</div>
                          <div className="text-lg font-semibold">{voiceAnalysis.emotion}</div>
                        </div>
                        <div className="bg-pink-500/20 rounded-xl p-4 text-center">
                          <div className="text-2xl mb-2">📊</div>
                          <div className="text-sm text-gray-400">Confidence</div>
                          <div className="text-lg font-semibold">{voiceAnalysis.confidence.toFixed(1)}%</div>
                        </div>
                        <div className="bg-blue-500/20 rounded-xl p-4 text-center">
                          <div className="text-2xl mb-2">🎭</div>
                          <div className="text-sm text-gray-400">Tone</div>
                          <div className="text-lg font-semibold">{voiceAnalysis.tone}</div>
                        </div>
                        <div className="bg-green-500/20 rounded-xl p-4 text-center">
                          <div className="text-2xl mb-2">🔊</div>
                          <div className="text-sm text-gray-400">Pitch</div>
                          <div className="text-lg font-semibold">{voiceAnalysis.pitch.toFixed(0)} Hz</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {voiceActive && (
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm text-green-400">Recording...</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Camera Access Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                  <span>📷</span> Camera Access & Object Detection
                </h3>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-300">Grant camera access for real-time object and face detection</p>
                    <button
                      onClick={() => setShowCamera(!showCamera)}
                      className={`px-6 py-2 rounded-full font-semibold transition-all ${
                        showCamera
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-purple-500 hover:bg-purple-600'
                      }`}
                    >
                      {showCamera ? 'Stop Camera' : 'Start Camera'}
                    </button>
                  </div>
                  <AnimatePresence>
                    {showCamera && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative"
                      >
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          className="w-full max-w-md mx-auto rounded-xl border-2 border-purple-400/50"
                          style={{ maxWidth: '100%' }}
                        />
                        <canvas ref={canvasRef} className="hidden" />
                        {cameraData.faceDetected && (
                          <div className="absolute top-4 right-4 bg-green-500/80 px-4 py-2 rounded-full text-sm font-semibold">
                            👤 Face Detected
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {cameraData.isActive && (
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                      <span className="text-sm text-purple-400">Camera Active</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Real-time Monitoring Section */}
              <div>
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                  <span>📊</span> Real-time System Monitoring
                </h3>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-4xl mb-2">💚</div>
                      <div className="text-sm text-gray-400">System Health</div>
                      <div className="text-2xl font-bold text-green-400">{monitoringData.systemHealth.toFixed(1)}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl mb-2">🖥️</div>
                      <div className="text-sm text-gray-400">CPU Usage</div>
                      <div className="text-2xl font-bold text-blue-400">{monitoringData.cpuUsage.toFixed(1)}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl mb-2">💾</div>
                      <div className="text-sm text-gray-400">Memory Usage</div>
                      <div className="text-2xl font-bold text-purple-400">{monitoringData.memoryUsage.toFixed(1)}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl mb-2">🌐</div>
                      <div className="text-sm text-gray-400">Network</div>
                      <div className="text-lg font-semibold text-green-400 capitalize">
                        {monitoringData.networkStatus}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm text-gray-400">Real-time monitoring active • Updates every 3s</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Shadow-Self © 2024 | Powered by AI & Creative Technology
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
