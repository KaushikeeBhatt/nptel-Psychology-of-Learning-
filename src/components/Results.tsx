import { Question } from '../data/questions';
import { Trophy, CheckCircle2, XCircle, Home, RotateCcw } from 'lucide-react';

interface ResultsProps {
  questions: Question[];
  answers: number[];
  onRestart: () => void;
  onHome: () => void;
}

export function Results({ questions, answers, onRestart, onHome }: ResultsProps) {
  const correctCount = answers.filter(
    (answer, index) => answer === questions[index].correctAnswer
  ).length;
  const percentage = Math.round((correctCount / questions.length) * 100);

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-emerald-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (percentage >= 80) return 'Excellent! Outstanding performance!';
    if (percentage >= 60) return 'Good job! Keep up the great work!';
    if (percentage >= 40) return 'Not bad! Room for improvement.';
    return 'Keep practicing! You can do better!';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full mb-4">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-slate-800 mb-2">
                Test Complete!
              </h1>
              <p className="text-lg text-slate-600">{getScoreMessage()}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {correctCount}/{questions.length}
                </div>
                <div className="text-slate-600">Correct Answers</div>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 text-center">
                <div className={`text-3xl font-bold ${getScoreColor()} mb-2`}>
                  {percentage}%
                </div>
                <div className="text-slate-600">Score Percentage</div>
              </div>
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-slate-600 mb-2">
                  {questions.length - correctCount}
                </div>
                <div className="text-slate-600">Incorrect Answers</div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={onRestart}
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Retake Test</span>
              </button>
              <button
                onClick={onHome}
                className="flex items-center space-x-2 bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Answer Review
            </h2>
            <div className="space-y-6">
              {questions.map((question, index) => {
                const isCorrect = answers[index] === question.correctAnswer;
                return (
                  <div
                    key={question.id}
                    className={`border-2 rounded-xl p-6 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50'
                        : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-start space-x-3 mb-4">
                      {isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <div className="font-semibold text-slate-700 mb-1">
                          Question {index + 1}
                        </div>
                        <div className="text-slate-800 mb-4">
                          {question.question}
                        </div>

                        <div className="space-y-2">
                          {question.options.map((option, optIndex) => {
                            const isUserAnswer = answers[index] === optIndex;
                            const isCorrectAnswer = question.correctAnswer === optIndex;

                            return (
                              <div
                                key={optIndex}
                                className={`p-3 rounded-lg ${
                                  isCorrectAnswer
                                    ? 'bg-emerald-100 border-2 border-emerald-500'
                                    : isUserAnswer && !isCorrect
                                    ? 'bg-red-100 border-2 border-red-500'
                                    : 'bg-white border border-slate-200'
                                }`}
                              >
                                <div className="flex items-center space-x-2">
                                  {isCorrectAnswer && (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  )}
                                  {isUserAnswer && !isCorrect && (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className={`${
                                    isCorrectAnswer ? 'font-semibold text-emerald-800' :
                                    isUserAnswer && !isCorrect ? 'font-semibold text-red-800' :
                                    'text-slate-700'
                                  }`}>
                                    {option}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
