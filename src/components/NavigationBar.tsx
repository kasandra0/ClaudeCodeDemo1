import React from 'react';
import { NavLink } from 'react-router-dom';

const NavigationBar: React.FC = () => {
    return (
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
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium transition-colors ${
                      isActive
                        ? 'bg-forest text-cream'
                        : 'text-dusty-rose hover:text-forest'
                    }`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/calendar"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium transition-colors ${
                      isActive
                        ? 'bg-forest text-cream'
                        : 'text-dusty-rose hover:text-forest'
                    }`
                  }
                >
                  Calendar
                </NavLink>
                <NavLink
                  to="/smoothies"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium transition-colors ${
                      isActive
                        ? 'bg-forest text-cream'
                        : 'text-dusty-rose hover:text-forest'
                    }`
                  }
                >
                  Smoothies
                </NavLink>
              </div>
            </div>
          </div>
        </nav>
    );
};

export default NavigationBar;