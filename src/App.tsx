import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './layouts/MainLayout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { MatchSkeleton } from './components/common/MatchSkeleton';
import { PlayerSkeleton } from './components/common/PlayerSkeleton';
import { StatSkeleton } from './components/common/StatSkeleton';

const queryClient = new QueryClient();

const WireframePage: React.FC<{ title: string; viewMode: 'matches' | 'players' | 'stats' }> = ({ title, viewMode }) => (
  <div className="animate-fadeIn">
    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-border pb-4 mb-6 gap-2">
      <div>
        <h1 className="text-2xl md:text-3xl font-condensed font-bold uppercase tracking-wider text-white">{title}</h1>
        <p className="text-xs text-gray-400 font-mono mt-0.5">TELEMETRY SECURE NODE FEED</p>
      </div>
      <div className="h-6 w-32 bg-card border border-border rounded flex items-center justify-center text-[10px] font-mono tracking-widest text-accent px-2">
        LIVE_SYNC_READY
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, idx) => (
        <React.Fragment key={idx}>
          {viewMode === 'matches' && <MatchSkeleton />}
          {viewMode === 'players' && <PlayerSkeleton />}
          {viewMode === 'stats' && <StatSkeleton />}
        </React.Fragment>
      ))}
    </div>
  </div>
);

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <MainLayout>
            <Routes>
              <Route path="/" element={<WireframePage title="Live Stream Analysis" viewMode="matches" />} />
              <Route path="/live" element={<Navigate to="/" replace />} />
              <Route path="/tournament" element={<WireframePage title="Tournament Framework" viewMode="stats" />} />
              <Route path="/teams" element={<WireframePage title="National Team Telemetry" viewMode="matches" />} />
              <Route path="/players" element={<WireframePage title="Player Registry Profiles" viewMode="players" />} />
              <Route path="/predictions" element={<WireframePage title="Predictive AI Engine" viewMode="stats" />} />
              <Route path="/tactics" element={<WireframePage title="Tactical Sandbox Environment" viewMode="stats" />} />
              <Route path="/injuries" element={<WireframePage title="Medical Injury Track" viewMode="players" />} />
              <Route path="/history" element={<WireframePage title="Historical Database Matrix" viewMode="matches" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        </ErrorBoundary>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;