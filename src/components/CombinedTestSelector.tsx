import { useState } from 'react';
import { ArrowLeft, Play, CheckCircle2 } from 'lucide-react';
import { getTotalWeeks, getQuestionsByWeeks } from '../data/questions';

interface CombinedTestSelectorProps {
  onBack: () => void;
  onStartTest: (weeks: number[]) => void;
}

export function CombinedTestSelector({ onBack, onStartTest }: CombinedTestSelectorProps) {
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);
  const totalWeeks = getTotalWeeks();
  const allWeeks = Array.from({ length: totalWeeks }, (_, i) => i);

  const toggleWeek = (week: number) => {
    setSelectedWeeks(prev =>
      prev.includes(week)
        ? prev.filter(w => w !== week)
        : [...prev, week].sort((a, b) => a - b)
    );
  };

  const selectPreset = (weeks: number[]) => {
    setSelectedWeeks(weeks);
  };

  const presets = [
    { name: '3 Weeks', weeks: [0, 1, 2] },
    { name: '5 Weeks', weeks: [0, 1, 2, 3, 4] },
    { name: '8 Weeks', weeks: [0, 1, 2, 3, 4, 5, 6, 7] },
    { name: 'All Weeks', weeks: allWeeks }
  ];

  const questionCount = selectedWeeks.length > 0
    ? getQuestionsByWeeks(selectedWeeks).length
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-800 mb-3">
              Combined Test Selection
            </h1>
            <p className="text-lg text-slate-600">
              Choose a preset or select custom weeks
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-4 mb-12">
            {presets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => selectPreset(preset.weeks)}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-2 border-transparent hover:border-emerald-500"
              >
                <div className="text-center">
                  <div className="text-xl font-bold text-slate-800 mb-2">
                    {preset.name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {preset.weeks.length} weeks
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Custom Selection
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {allWeeks.map((week) => (
                <button
                  key={week}
                  onClick={() => toggleWeek(week)}
                  className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedWeeks.includes(week)
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
                  }`}
                >
                  <div className="font-bold text-lg">Week {week}</div>
                  {selectedWeeks.includes(week) && (
                    <CheckCircle2 className="absolute top-1 right-1 w-5 h-5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {selectedWeeks.length > 0 && (
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-slate-800">
                    Selected: {selectedWeeks.length} week{selectedWeeks.length !== 1 ? 's' : ''}
                  </div>
                  <div className="text-sm text-slate-600">
                    Total questions: {questionCount}
                  </div>
                </div>
                <button
                  onClick={() => onStartTest(selectedWeeks)}
                  className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Test</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
