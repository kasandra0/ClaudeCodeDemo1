import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import './App.css';
import HomeSmoothie from './pages/HomeSmoothie';
import CreateSmoothie from './pages/CreateSmoothie';
import UpdateSmoothie from './pages/UpdateSmoothie';
import NavigationBar from './components/NavigationBar';

function App() {

  return (
    <div className="min-h-screen bg-cream">
      <BrowserRouter>
        {/* Navigation */}
        <NavigationBar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/smoothies" element={<HomeSmoothie />} />
          <Route path="/smoothies/create" element={<CreateSmoothie />} />
          <Route path="/smoothies/:id" element={<UpdateSmoothie />} />
        </Routes>
      </BrowserRouter>

      {/* Main Content */}
      <main>
      </main>
    </div>
  );
}

export default App;
