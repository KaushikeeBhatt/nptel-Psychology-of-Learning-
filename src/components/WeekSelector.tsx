import { ArrowLeft, Play } from 'lucide-react';
import { getTotalWeeks, getQuestionsByWeek } from '../data/questions';

interface WeekSelectorProps {
  onBack: () => void;
  onStartTest: (weeks: number[]) => void;
}

export function WeekSelector({ onBack, onStartTest }: WeekSelectorProps) {
  const totalWeeks = getTotalWeeks();
  const weeks = Array.from({ length: totalWeeks }, (_, i) => i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-800 mb-3">
              Select a Week
            </h1>
            <p className="text-lg text-slate-600">
              Choose any week to start your test
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {weeks.map((week) => {
              const questionCount = getQuestionsByWeek(week).length;
              return (
                <button
                  key={week}
                  onClick={() => onStartTest([week])}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-2 border-transparent hover:border-blue-500"
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="text-3xl font-bold text-blue-600 group-hover:text-blue-700">
                      Week {week}
                    </div>
                    <div className="text-sm text-slate-500">
                      {questionCount} questions
                    </div>
                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center space-x-2 text-blue-600">
                        <Play className="w-4 h-4" />
                        <span className="text-sm font-medium">Start Test</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
