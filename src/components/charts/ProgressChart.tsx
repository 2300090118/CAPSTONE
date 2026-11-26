import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const ACCENT = '#3b8b96';
const ACCENT_LIGHT = '#88c4cb';
const INK = '#647182';
const INK_LIGHT = '#aeb6c0';

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #d4d8de',
  borderRadius: '0.75rem',
  fontSize: '0.75rem',
  boxShadow: '0 4px 12px -4px rgb(0 0 0 / 0.1)',
};

interface ChartProps {
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  yLabel?: string;
  height?: number;
  type?: 'line' | 'area' | 'bar';
  color?: string;
}

export function ProgressChart({ data, xKey, yKey, height = 260, type = 'area', color = ACCENT }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      {type === 'line' ? (
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eceef1" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} dot={{ r: 3, fill: color }} activeDot={{ r: 5 }} />
        </LineChart>
      ) : type === 'bar' ? (
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eceef1" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#f6f7f8' }} />
          <Bar dataKey={yKey} fill={color} radius={[6, 6, 0, 0]} />
        </BarChart>
      ) : (
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#eceef1" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} fill="url(#gradient)" />
        </AreaChart>
      )}
    </ResponsiveContainer>
  );
}

interface MultiChartProps {
  data: Record<string, unknown>[];
  xKey: string;
  series: { key: string; label: string; color?: string }[];
  height?: number;
  type?: 'line' | 'bar' | 'area';
}

export function MultiSeriesChart({ data, xKey, series, height = 260, type = 'bar' }: MultiChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      {type === 'line' ? (
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eceef1" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color || ACCENT} strokeWidth={2} dot={false} />
          ))}
        </LineChart>
      ) : (
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eceef1" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: INK }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#f6f7f8' }} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          {series.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color || ACCENT} radius={[6, 6, 0, 0]} />
          ))}
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}

interface PieChartProps {
  data: { name: string; value: number; color?: string }[];
  height?: number;
}

const PIE_COLORS = [ACCENT, ACCENT_LIGHT, INK, INK_LIGHT];

export function DistributionChart({ data, height = 260 }: PieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2}>
          {data.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export { ACCENT, ACCENT_LIGHT, INK, INK_LIGHT };
