import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Data array with 3 sample questions per level
const questionsData = {
  perception: [
    "What's something people often misunderstand about you?",
    "What's a small thing that always makes your day better?",
    "If you could master any skill instantly, what would it be and why?"
  ],
  connection: [
    "When was the last time you felt truly understood by someone?",
    "What's a quality you admire in others that you'd like to develop more in yourself?",
    "What does meaningful connection look like to you?"
  ],
  reflection: [
    "What's a belief you held strongly in the past that has changed?",
    "If you could give advice to your younger self, what would it be?",
    "What part of yourself are you still getting to know?"
  ]
}

// Dig Deeper wildcard questions
const digDeeperQuestions = [
  "Tell me more about that - what made you think of it that way?",
  "How has that shaped who you are today?",
  "What would you want people to understand about this?",
  "What's something you've never shared about this before?"
]

function App() {
  const [currentLevel, setCurrentLevel] = useState('perception')
  const [currentCard, setCurrentCard] = useState(0)
  const [showDigDeeper, setShowDigDeeper] = useState(false)
  const [digDeeperIndex, setDigDeeperIndex] = useState(0)

  // Get current question
  const getCurrentQuestion = () => {
    if (showDigDeeper) {
      return digDeeperQuestions[digDeeperIndex]
    }
    const questions = questionsData[currentLevel]
    const index = currentCard < questions.length ? currentCard : 0
    return questions[index]
  }

  // Handle next card - draw randomly
  const handleNextCard = () => {
    const questions = questionsData[currentLevel]
    let newIndex
    do {
      newIndex = Math.floor(Math.random() * questions.length)
    } while (newIndex === currentCard && questions.length > 1)
    
    setCurrentCard(newIndex)
    setShowDigDeeper(false)
  }

  // Handle level change
  const handleLevelChange = (level) => {
    setCurrentLevel(level)
    setCurrentCard(0)
    setShowDigDeeper(false)
  }

  // Handle Dig Deeper
  const handleDigDeeper = () => {
    if (!showDigDeeper) {
      setShowDigDeeper(true)
      setDigDeeperIndex(Math.floor(Math.random() * digDeeperQuestions.length))
    } else {
      // Get a different dig deeper question
      let newIndex
      do {
        newIndex = Math.floor(Math.random() * digDeeperQuestions.length)
      } while (newIndex === digDeeperIndex && digDeeperQuestions.length > 1)
      setDigDeeperIndex(newIndex)
    }
  }

  // Animation variants for the card
  const cardVariants = {
    initial: { 
      opacity: 0, 
      rotateY: -90,
      scale: 0.8
    },
    animate: { 
      opacity: 1, 
      rotateY: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      rotateY: 90,
      scale: 0.8,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  }

  const levelColors = {
    perception: 'from-blue-500 to-purple-600',
    connection: 'from-purple-500 to-pink-600',
    reflection: 'from-pink-500 to-orange-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl font-bold text-white mb-2">We're Kinda Friends</h1>
        <p className="text-slate-300 text-lg">A card game for meaningful conversations</p>
      </motion.div>

      {/* Level Selector */}
      <div className="flex gap-2 mb-8">
        {['perception', 'connection', 'reflection'].map((level) => (
          <motion.button
            key={level}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLevelChange(level)}
            className={`px-6 py-3 rounded-full font-semibold capitalize transition-all ${
              currentLevel === level
                ? 'bg-white text-purple-900 shadow-lg'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {level}
          </motion.button>
        ))}
      </div>

      {/* Card Container */}
      <div className="w-full max-w-2xl mb-8 perspective-1000">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentLevel}-${currentCard}-${showDigDeeper ? 'deeper' : 'normal'}`}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`bg-gradient-to-br ${levelColors[currentLevel]} rounded-3xl shadow-2xl p-12 min-h-[300px] flex items-center justify-center`}
          >
            <div className="text-center">
              {showDigDeeper && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-white mb-4"
                >
                  🔍 Dig Deeper
                </motion.div>
              )}
              <p className="text-white text-2xl md:text-3xl font-light leading-relaxed">
                {getCurrentQuestion()}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNextCard}
          className="px-8 py-4 bg-white text-purple-900 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
        >
          Next Card
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDigDeeper}
          className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
        >
          {showDigDeeper ? 'Dig Even Deeper' : 'Dig Deeper'}
        </motion.button>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-slate-400 text-sm text-center"
      >
        <p>Level: <span className="capitalize font-semibold">{currentLevel}</span></p>
      </motion.div>
    </div>
  )
}

export default App
