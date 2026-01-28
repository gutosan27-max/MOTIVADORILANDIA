
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface PointsChartProps {
  data: {
    foco: number;
    acao: number;
    execucao: number;
    consistencia: number;
  };
}

export const PointsChart: React.FC<PointsChartProps> = ({ data }) => {
  const chartData = [
    { subject: 'Foco', A: data.foco, fullMark: 100 },
    { subject: 'Ação', A: data.acao, fullMark: 100 },
    { subject: 'Execução', A: data.execucao, fullMark: 100 },
    { subject: 'Consistência', A: data.consistencia, fullMark: 100 },
  ];

  return (
    <div className="w-full h-64 flex justify-center items-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <Radar
            name="Skills"
            dataKey="A"
            stroke="#eab308"
            fill="#eab308"
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
