import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Radio, Trophy, Shield, Users, LineChart, 
  Settings, Activity, History, Menu, X, Bell 
} from 'lucide-react';

const navigationItems = [
  { path: '/live', name: 'Live', icon: Radio },
  { path: '/tournament', name: 'Tournament', icon: Trophy },
  { path: '/teams', name: 'Teams', icon: Shield },
  { path: '/players', name: 'Players', icon: Users },
  { path: '/predictions', name: 'Predictions', icon: LineChart },
  { path: '/tactics', name: 'Tactics', icon: Settings },
  { path: '/injuries', name: 'Injuries', icon: Activity },
  { path: '/history', name: 'History', icon: History },
];

const LogoWC26 = () => (
  <div className="flex items-center gap-2 font-condensed font-black tracking-widest text-lg text-white">
    <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
    <span>FIFA WC26</span>
  </div>
);

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background bg-pitch-lines text-gray-100 font-sans flex flex-col antialiased">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 h-16 bg-card border-b border-border z-50 sticky top-0">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-400 hover:text-white">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <LogoWC26 />
        <button className="text-gray-400 hover:text-accent relative">
          <Bell size={22} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full" />
        </button>
      </header>

      <div className="flex flex-1 relative">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-[240px] bg-card border-r border-border fixed top-0 bottom-0 left-0 z-40 p-4">
          <div className="mb-8 px-2 py-4 border-b border-border/50">
            <LogoWC26 />
            <div className="text-[10px] text-accent tracking-widest font-mono uppercase mt-1">INTELLIGENCE PLATFORM</div>
          </div>
          <nav className="flex-1 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path === '/live' && location.pathname === '/');
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-3 text-sm font-medium transition-all duration-200 border-l-[3px] ${
                    isActive
                      ? 'bg-accent/5 text-accent border-accent font-semibold'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border-transparent'
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Flyout Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-16 bg-background/95 z-40 p-4 flex flex-col animate-fadeIn">
            <nav className="space-y-1">
              {navigationItems.slice(4).map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3.5 text-base rounded-lg transition-all ${
                      isActive ? 'bg-accent/10 text-accent font-bold' : 'text-gray-300'
                    }`}
                  >
                    <Icon size={20} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-[240px] pb-20 lg:pb-0 min-w-0">
          <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-around z-40 px-2">
          {navigationItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/live' && location.pathname === '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full py-2 ${
                  isActive ? 'text-accent' : 'text-gray-400'
                }`}
              >
                <Icon size={20} />
                <span className="text-[10px] mt-1 font-medium tracking-wide">{item.name}</span>
              </Link>
            );
          })}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex flex-col items-center justify-center flex-1 h-full py-2 ${
              mobileMenuOpen ? 'text-accent' : 'text-gray-400'
            }`}
          >
            <Menu size={20} />
            <span className="text-[10px] mt-1 font-medium tracking-wide">More</span>
          </button>
        </nav>
      </div>
    </div>
  );
};