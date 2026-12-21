'use client';

import React from 'react';
import Link from 'next/link';
import {
  Percent,
  Tag,
  Receipt,
  Calculator,
  Divide,
  EqualNot,
  UserCheck,
  CalendarDays,
  ClockAlert,
  Briefcase,
  Clock,
  CalendarRange,
  Scale,
  Ruler,
  Navigation,
  Thermometer,
  Beaker,
  Coins,
  FileCheck,
  FileSpreadsheet,
  FileOutput,
  Layers,
  Scissors,
  Minimize2,
  IdCard,
  Car,
  PiggyBank,
  Wallet,
  Gift,
  Baby,
  Home,
  Building,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Tool } from '@/data/tools';

const ICON_MAP: Record<string, React.ElementType> = {
  Percent,
  Tag,
  Receipt,
  Calculator,
  Divide,
  EqualNot,
  UserCheck,
  CalendarDays,
  ClockAlert,
  Briefcase,
  Clock,
  CalendarRange,
  Scale,
  Ruler,
  Navigation,
  Thermometer,
  Beaker,
  Coins,
  FileCheck,
  FileSpreadsheet,
  FileOutput,
  Layers,
  Scissors,
  Minimize2,
  IdCard,
  Car,
  PiggyBank,
  Wallet,
  Gift,
  Baby,
  Home,
  Building,
};

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const IconComponent = ICON_MAP[tool.iconName] || Calculator;

  return (
    <Link
      href={`/${tool.slug}/`}
      className="group relative flex flex-col justify-between p-5 bg-white rounded-xl border border-slate-200/90 hover:border-blue-400 hover:shadow-md transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
            <IconComponent className="w-5 h-5" />
          </div>
          {tool.badge && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              <Sparkles className="w-3 h-3 text-blue-600" />
              {tool.badge}
            </span>
          )}
        </div>

        <h2 className="font-semibold text-slate-900 group-hover:text-blue-600 text-base mb-1.5 transition-colors">
          {tool.name}
        </h2>
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500 group-hover:text-blue-600">
        <span className="text-slate-600">{tool.categoryName}</span>
        <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
          {tool.category === 'strumenti-pdf'
            ? 'Apri strumento PDF'
            : tool.category === 'convertitori'
              ? 'Apri convertitore'
              : 'Apri calcolatore'}
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
