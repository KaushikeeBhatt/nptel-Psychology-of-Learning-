import { BookOpen, Users } from 'lucide-react';

interface HomeProps {
  onSelectMode: (mode: 'individual' | 'combined') => void;
}

export function Home({ onSelectMode }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-800 mb-4">
            Psychology of Learning
          </h1>
          <p className="text-xl text-slate-600">
            NPTEL Online Certification Course - IIT Kharagpur
          </p>
          <p className="text-lg text-slate-500 mt-2">July 2024</p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <button
            onClick={() => onSelectMode('individual')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-300">
                <BookOpen className="w-10 h-10 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                Individual Weekly Tests
              </h2>
              <p className="text-slate-600 text-center">
                Take tests for specific weeks. Perfect for focused practice and review.
              </p>
              <div className="pt-4">
                <span className="text-sm text-slate-500">Week 0 - Week 11</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelectMode('combined')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-emerald-500"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-300">
                <Users className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                Combined Tests
              </h2>
              <p className="text-slate-600 text-center">
                Challenge yourself with combined tests from multiple weeks.
              </p>
              <div className="pt-4 space-y-1 text-sm text-slate-500">
                <div>3 weeks • 5 weeks • 8 weeks</div>
                <div>All weeks • Custom selection</div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
