import { useState } from 'react';
import { Home } from './components/Home';
import { WeekSelector } from './components/WeekSelector';
import { CombinedTestSelector } from './components/CombinedTestSelector';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { getQuestionsByWeeks } from './data/questions';
import { Question } from './data/questions';
import { Analytics } from '@vercel/analytics/react' 

type Screen = 'home' | 'week-selector' | 'combined-selector' | 'quiz' | 'results';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const handleSelectMode = (mode: 'individual' | 'combined') => {
    if (mode === 'individual') {
      setCurrentScreen('week-selector');
    } else {
      setCurrentScreen('combined-selector');
    }
  };

  const handleStartTest = (weeks: number[]) => {
    setSelectedWeeks(weeks);
    const testQuestions = getQuestionsByWeeks(weeks);
    setQuestions(testQuestions);
    setCurrentScreen('quiz');
  };

  const handleCompleteQuiz = (answers: number[]) => {
    setUserAnswers(answers);
    setCurrentScreen('results');
  };

  const handleRestart = () => {
    const testQuestions = getQuestionsByWeeks(selectedWeeks);
    setQuestions(testQuestions);
    setUserAnswers([]);
    setCurrentScreen('quiz');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedWeeks([]);
    setQuestions([]);
    setUserAnswers([]);
  };

  return (
    <>
      {currentScreen === 'home' && <Home onSelectMode={handleSelectMode} />}

      {currentScreen === 'week-selector' && (
        <WeekSelector
          onBack={handleBackToHome}
          onStartTest={handleStartTest}
        />
      )}

      {currentScreen === 'combined-selector' && (
        <CombinedTestSelector
          onBack={handleBackToHome}
          onStartTest={handleStartTest}
        />
      )}

      {currentScreen === 'quiz' && (
        <Quiz questions={questions} onComplete={handleCompleteQuiz} />
      )}

      {currentScreen === 'results' && (
        <Results
          questions={questions}
          answers={userAnswers}
          onRestart={handleRestart}
          onHome={handleBackToHome}
        />
      )}
      <Analytics />
    </>
  );
}

export default App;
