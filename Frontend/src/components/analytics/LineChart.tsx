import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';
import { colors } from '@/theme';

interface LineChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fillGradient?: boolean;
}

// Minimal dependency-free line chart built directly on react-native-svg
// primitives (no charting library) — mirrors the pure-SVG chart
// approach used on prior dashboards.
export default function LineChart({ data, width = 320, height = 120, color = colors.chartLineSleep, fillGradient = true }: LineChartProps) {
  if (data.length === 0) return null;
  const paddingY = 14;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = width / Math.max(1, data.length - 1);

  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = paddingY + (1 - (v - min) / range) * (height - paddingY * 2);
    return { x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${points[points.length - 1].x},${height} L0,${height} Z`;
  const gradId = `grad-${color.replace('#', '')}`;

  return (
    <View>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity={0.35} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <Line key={f} x1={0} x2={width} y1={height * f} y2={height * f} stroke={colors.chartGrid} strokeWidth={1} />
        ))}
        {fillGradient && <Path d={areaPath} fill={`url(#${gradId})`} stroke="none" />}
        <Path d={linePath} stroke={color} strokeWidth={2.5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={i === points.length - 1 ? 4 : 0} fill={color} />
        ))}
      </Svg>
    </View>
  );
}
