import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import './App.css';
import HomeSmoothie from './pages/HomeSmoothie';
import CreateSmoothie from './pages/CreateSmoothie';
import UpdateSmoothie from './pages/UpdateSmoothie';
import NavigationBar from './components/NavigationBar';
import Signup from './components/Signup';
import Signin from './components/Signin';
import { AuthContextProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';

function App() {

  return (
    <div className="min-h-screen bg-cream">
      <AuthContextProvider>
        <BrowserRouter>
          {/* Navigation */}
          <NavigationBar />
          <Routes>
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/calendar" element={<PrivateRoute><CalendarView /></PrivateRoute>} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/smoothies" element={<HomeSmoothie />} />
            <Route path="/smoothies/create" element={<CreateSmoothie />} />
            <Route path="/smoothies/:id" element={<UpdateSmoothie />} />
          </Routes>
        </BrowserRouter>
      </AuthContextProvider>

      {/* Main Content */}
      <main></main>
    </div>
  );
}

export default App;
