import React from 'react';
import { View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors } from '@/theme';

interface BarChartProps {
  data: { value: number; max: number }[];
  width?: number;
  height?: number;
  color?: string;
  barColorLow?: string;
}

export default function BarChart({ data, width = 320, height = 120, color = colors.chartBarTask, barColorLow = colors.surfaceHigh }: BarChartProps) {
  if (data.length === 0) return null;
  const gap = 6;
  const barWidth = (width - gap * (data.length - 1)) / data.length;

  return (
    <Svg width={width} height={height}>
      {data.map((d, i) => {
        const pct = d.max > 0 ? d.value / d.max : 0;
        const barHeight = Math.max(3, pct * height);
        const x = i * (barWidth + gap);
        const y = height - barHeight;
        return (
          <Rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            rx={4}
            height={barHeight}
            fill={pct >= 0.99 ? colors.success : pct === 0 ? barColorLow : color}
            opacity={pct === 0 ? 0.5 : 1}
          />
        );
      })}
    </Svg>
  );
}
