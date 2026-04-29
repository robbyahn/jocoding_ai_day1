import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { questions, Dimension } from './data/questions'
import { mbtiTypes } from './data/mbtiTypes'
import './index.css'

type AppState = 'intro' | 'quiz' | 'result';

function App() {
  const [state, setState] = useState<AppState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<Dimension, number>>({
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0
  });
  const [result, setResult] = useState<string | null>(null);

  const startQuiz = () => {
    setState('quiz');
    setCurrentQuestionIndex(0);
    setScores({ EI: 0, SN: 0, TF: 0, JP: 0 });
  };

  const handleAnswer = (value: number) => {
    const question = questions[currentQuestionIndex];
    const newScores = { ...scores, [question.dimension]: scores[question.dimension] + value };
    setScores(newScores);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const calculateResult = (finalScores: Record<Dimension, number>) => {
    const type = [
      finalScores.EI >= 0 ? 'E' : 'I',
      finalScores.SN >= 0 ? 'S' : 'N',
      finalScores.TF >= 0 ? 'T' : 'F',
      finalScores.JP >= 0 ? 'J' : 'P'
    ].join('');
    setResult(type);
    setState('result');
  };

  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="container">
      <AnimatePresence mode="wait">
        {state === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card"
          >
            <h1>MBTI Discoverer</h1>
            <p>
              Discover your true personality type with our interactive assessment. 
              Find out how you perceive the world and make decisions.
            </p>
            <button onClick={startQuiz}>Start Assessment</button>
          </motion.div>
        )}

        {state === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card"
          >
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
            <p style={{ marginBottom: '10px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </p>
            <h2>{questions[currentQuestionIndex].text}</h2>
            <div style={{ marginTop: '30px' }}>
              {questions[currentQuestionIndex].options.map((option, idx) => (
                <button
                  key={idx}
                  className="option-btn"
                  onClick={() => handleAnswer(option.value)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {state === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
            style={{ textAlign: 'center' }}
          >
            <p style={{ marginBottom: '10px' }}>Your Personality Type is</p>
            <h1 className="result-type" style={{ color: mbtiTypes[result].color }}>
              {result}
            </h1>
            <h2 style={{ marginBottom: '20px' }}>{mbtiTypes[result].title}</h2>
            <p>{mbtiTypes[result].description}</p>
            <div style={{ marginBottom: '30px' }}>
              {mbtiTypes[result].traits.map((trait, idx) => (
                <span key={idx} className="trait-badge">{trait}</span>
              ))}
            </div>
            <button onClick={startQuiz}>Retake Quiz</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
