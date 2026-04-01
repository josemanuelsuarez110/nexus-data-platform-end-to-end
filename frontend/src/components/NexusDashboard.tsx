"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { Database, Zap, Activity, ShieldCheck, Box, Server, Shuffle } from 'lucide-react';

const streamData = Array.from({ length: 20 }).map((_, i) => ({
  time: `10:${i.toString().padStart(2, '0')}`,
  events: Math.floor(Math.random() * 2000) + 8000,
  latency: Math.floor(Math.random() * 15) + 5
}));

const dwhPerformance = [
  { metric: "Heavy Aggregation", before: 14500, after: 12 },
  { metric: "Full Pagination", before: 8400, after: 30 },
  { metric: "Star Join", before: 4200, after: 8 },
];

export default function NexusDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-black text-zinc-100 p-8 font-sans">
      
      {/* HEADER */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-600/20 rounded-xl border border-violet-500/30">
            <ShieldCheck className="w-8 h-8 text-violet-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Nexus Data Platform</h1>
            <p className="text-zinc-500 text-sm mt-1">End-to-End Enterprise Architecture Control</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-2 rounded-lg">
          <button className="px-4 py-2 bg-violet-600 text-white rounded font-medium text-sm shadow-[0_0_15px_rgba(139,92,246,0.5)]">
            Live Monitoring
          </button>
        </div>
      </motion.header>

      {/* TOP KPI CARDS */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <Card title="Streaming Ingestion" value="10.4k msg/s" subtitle="Kafka + Spark (Online)" icon={<Zap className="text-amber-400" />} />
        <Card title="Data Lake Volume" value="1.8 PB" subtitle="Bronze/Silver/Gold (S3)" icon={<Database className="text-cyan-400" />} />
        <Card title="Data Warehouse" value="Gen 4 MPP" subtitle="Star Schema Active" icon={<Box className="text-violet-400" />} />
        <Card title="DAG Orchestration" value="100% Health" subtitle="Airflow Synced" icon={<Activity className="text-emerald-400" />} />
      </motion.div>

      {/* CHARTS LAYER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Real-Time Kafka Stream */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-panel rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Shuffle className="w-5 h-5 text-zinc-400" /> Real-Time Event Throughput (Kafka)
            </h2>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={streamData}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#e4e4e7' }}
                />
                <Area type="monotone" dataKey="events" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorEvents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* SQL Optimization Metrics */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-panel rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 blur-3xl rounded-full pointer-events-none"></div>
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-6">
            <Server className="w-5 h-5 text-zinc-400" /> Advanced SQL Optimization (ms)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dwhPerformance} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="metric" type="category" stroke="#a1a1aa" fontSize={12} width={120} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#27272a', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="before" name="Unoptimized (Filesort/Scans)" fill="#3f3f46" radius={[0, 4, 4, 0]} barSize={16} />
                <Bar dataKey="after" name="Optimized (B-Tree/Covering)" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>

      {/* ARCHITECTURE DIAGRAM / MEDALLION LAYER */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-panel rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold mb-6">Medallion Data Lake Pipeline</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MedallionPhase 
            color="bg-amber-900/40 border-amber-700/50 text-amber-400" 
            title="🥉 BRONZE"
            desc="Raw JSON ingest from Kafka Streams. Complete, untyped history."
            size="1.5 TB"
          />
          <MedallionPhase 
            color="bg-zinc-800/60 border-zinc-600/50 text-zinc-300" 
            title="🥈 SILVER"
            desc="Deduplicated, Parquet formatted, and partitioned heavily by Date."
            size="850 GB"
          />
          <MedallionPhase 
            color="bg-emerald-900/30 border-emerald-600/50 text-emerald-400" 
            title="🥇 GOLD"
            desc="Star Schema aggregates ready for Snowflake/Reporting consumption."
            size="45 GB"
          />
        </div>
      </motion.div>

    </div>
  );
}

function Card({ title, value, subtitle, icon }: any) {
  return (
    <div className="glass-panel rounded-2xl p-5 border border-zinc-800 hover:border-violet-500/30 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-zinc-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-2 text-zinc-100">{value}</h3>
          <p className="text-zinc-500 text-xs mt-1">{subtitle}</p>
        </div>
        <div className="p-2 bg-zinc-900 rounded-lg group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>
    </div>
  )
}

function MedallionPhase({ color, title, desc, size }: any) {
  return (
    <div className={`p-5 rounded-xl border ${color} relative overflow-hidden`}>
      <h4 className="font-bold text-lg">{title} Layer</h4>
      <p className="text-sm opacity-80 mt-2 mb-4">{desc}</p>
      <div className="text-right">
        <span className="text-xs uppercase tracking-wider opacity-60">Storage Cost</span>
        <p className="font-mono font-semibold">{size}</p>
      </div>
    </div>
  )
}
