import React from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { AnalysisResult } from '../types';

interface VisualizerProps {
  data: AnalysisResult;
}

const Visualizer: React.FC<VisualizerProps> = ({ data }) => {
  const isFaster = data.comparisonFactor > 1;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-4 md:p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-slate-400 text-xs md:text-sm font-medium uppercase tracking-wider mb-2">Efficiency Gain</span>
          <div className="flex items-baseline gap-1">
            <span className={`text-3xl md:text-4xl font-bold ${isFaster ? 'text-emerald-400' : 'text-rose-400'}`}>
              {data.comparisonFactor > 1000 ? '>1000' : Math.round(data.comparisonFactor)}x
            </span>
            <span className="text-slate-500 font-medium text-sm md:text-base">Faster</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-4 md:p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-slate-400 text-xs md:text-sm font-medium uppercase tracking-wider mb-2">User Approach</span>
          <span className="text-2xl md:text-3xl font-mono text-purple-400 font-bold">{data.userBigO}</span>
          <span className="text-xs text-slate-500 mt-2">Complexity</span>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-4 md:p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
          <span className="text-slate-400 text-xs md:text-sm font-medium uppercase tracking-wider mb-2">Optimized</span>
          <span className="text-2xl md:text-3xl font-mono text-cyan-400 font-bold">{data.altBigO}</span>
          <span className="text-xs text-slate-500 mt-2">Complexity</span>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 md:p-6 shadow-xl overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-slate-200">Growth Rate Visualization</h3>
          <div className="flex gap-4 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span>
              <span className="text-slate-400">Your Input</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              <span className="text-slate-400">Alternative</span>
            </div>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data.data}
              margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
            >
              <defs>
                <linearGradient id="colorUser" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAlt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="n" 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                tickMargin={10}
                label={{ value: 'Input Size (N)', position: 'insideBottomRight', offset: -15, fill: '#64748b', fontSize: 12 }} 
              />
              <YAxis 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                width={40}
                label={{ value: 'Ops (Cost)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 12, offset: 10 }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px', fontSize: '12px' }}
                itemStyle={{ color: '#f8fafc' }}
                formatter={(value: number) => [value.toLocaleString(), 'Ops']}
                labelFormatter={(label) => `N = ${label}`}
              />
              <Area 
                type="monotone" 
                dataKey="userOps" 
                stroke="#a855f7" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorUser)" 
                name="Your Code"
                animationDuration={1500}
              />
              <Area 
                type="monotone" 
                dataKey="altOps" 
                stroke="#22d3ee" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAlt)" 
                name="Optimized"
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8">
        <h3 className="text-xl font-semibold text-slate-100 mb-4">{data.title}</h3>
        <p className="text-slate-300 leading-relaxed text-lg mb-6 whitespace-pre-line">
          {data.explanation}
        </p>
        
        {data.suggestion && (
          <div className="bg-cyan-950/30 border border-cyan-900/50 p-4 rounded-xl flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div>
              <h4 className="text-cyan-400 font-semibold mb-1">Optimization Tip</h4>
              <p className="text-cyan-100/80 text-sm">{data.suggestion}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Visualizer;