import { useState } from 'react';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'calendar'>('dashboard');

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-olive">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-forest rounded-lg flex items-center justify-center">
                <span className="text-cream font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-bold text-forest">Rootine</span>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'dashboard'
                    ? 'bg-forest text-cream'
                    : 'text-forest hover:bg-cream'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveView('calendar')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'calendar'
                    ? 'bg-forest text-cream'
                    : 'text-forest hover:bg-cream'
                }`}
              >
                Calendar
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {activeView === 'dashboard' ? <Dashboard /> : <CalendarView />}
      </main>
    </div>
  );
}

export default App;
