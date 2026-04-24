import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', co2: 240 },
  { name: 'Tue', co2: 139 },
  { name: 'Wed', co2: 980 },
  { name: 'Thu', co2: 390 },
  { name: 'Fri', co2: 480 },
  { name: 'Sat', co2: 180 },
  { name: 'Sun', co2: 100 },
];

const SustainabilityChart: React.FC = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 0,
            left: -20,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00b894" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#00b894" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
          <YAxis tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
          <Tooltip 
            contentStyle={{backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
            itemStyle={{color: '#004a99', fontWeight: 600}}
          />
          <Area type="monotone" dataKey="co2" stroke="#00b894" strokeWidth={2} fillOpacity={1} fill="url(#colorCo2)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SustainabilityChart;