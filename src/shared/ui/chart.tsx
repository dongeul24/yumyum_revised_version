'use client';

import * as React from 'react';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import { cn } from '@/shared/lib/utils';

interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: Array<Record<string, string | number | boolean>>;
  index: string;
  categories: string[];
  colors?: string[];
}

export function Chart({ className, data, index, categories, colors, ...props }: ChartProps) {
  return (
    <div className={cn('h-[350px]', className)} {...props}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={index} />
          <YAxis />
          <Tooltip />
          <Legend />
          {categories.map((category, i) => (
            <Bar key={category} dataKey={category} fill={colors?.[i] || `hsl(var(--chart-${i + 1}))`} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export interface ChartConfig {
  [key: string]: {
    label: string;
    color?: string;
  };
}

export interface ChartContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function ChartContainer({ children, className }: ChartContainerProps) {
  return <div className={cn('h-[350px]', className)}>{children}</div>;
}

export interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value: string | number | boolean }>;
  label?: string;
}

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background rounded-lg border p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-[0.70rem] uppercase">{label}</span>
            <span className="text-muted-foreground font-bold">{payload[0].value}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

export interface ChartTooltipContentProps {
  data: Array<Record<string, string | number | boolean>>;
  categories: string[];
  colors?: string[];
}

export function ChartTooltipContent({ data, categories, colors }: ChartTooltipContentProps) {
  return (
    <div className="bg-background rounded-lg border p-2 shadow-sm">
      <div className="grid grid-cols-2 gap-2">
        {categories.map((category, i) => (
          <div key={category} className="flex flex-col">
            <span
              className="text-muted-foreground text-[0.70rem] uppercase"
              style={{ color: colors?.[i] || `hsl(var(--chart-${i + 1}))` }}
            >
              {category}
            </span>
            <span className="text-muted-foreground font-bold">{data[0]?.[category] || ''}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
