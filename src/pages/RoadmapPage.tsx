import React from 'react';
import { BookText, PenTool, Mic, FileText, Award } from 'lucide-react';
import { Unit, LessonNode } from '../types';
import { RoadmapNode } from '../components/Roadmap/RoadmapNode';
import { NavTab } from '../components/BottomNav';

interface RoadmapPageProps {
  units: Unit[];
  onStartLesson: (node: LessonNode) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const unitBannerColors: Record<string, string> = {
  green: 'bg-duo-green border-duo-green-dark',
  blue: 'bg-duo-blue border-duo-blue-dark',
  orange: 'bg-duo-orange border-duo-orange-dark',
  purple: 'bg-duo-purple border-duo-purple-dark',
  red: 'bg-duo-red border-duo-red-dark'
};

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  units,
  onStartLesson,
  onNavigateTab
}) => {
  const quickTools: { tab: NavTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'vocabulary', label: 'Vocabulario', icon: <BookText className="w-4 h-4" /> },
    { tab: 'writing', label: 'Escritura', icon: <PenTool className="w-4 h-4" /> },
    { tab: 'speaking', label: 'Habla', icon: <Mic className="w-4 h-4" /> },
    { tab: 'readings', label: 'Lecturas', icon: <FileText className="w-4 h-4" /> },
    { tab: 'mastery', label: 'Maestría', icon: <Award className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-28">
      {/* Quick access modules */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-3 mb-4">
        {quickTools.map((tool) => (
          <button
            key={tool.tab}
            onClick={() => onNavigateTab(tool.tab)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white dark:bg-gray-800 border-2 border-b-4 border-gray-200 dark:border-gray-700 text-xs font-extrabold text-gray-700 dark:text-gray-200 hover:border-sky-400 active:border-b-2 active:translate-y-0.5 transition-all"
          >
            {tool.icon}
            {tool.label}
          </button>
        ))}
      </div>

      {/* Units */}
      <div className="space-y-8">
        {units.map((unit) => (
          <section key={unit.id} className="space-y-4">
            <div
              className={`rounded-3xl border-b-4 p-5 text-white shadow-sm ${
                unitBannerColors[unit.themeColor] || unitBannerColors.green
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-black/20 px-2.5 py-1 rounded-full">
                  {unit.sejongBook}
                </span>
                <span className="text-sm font-black opacity-90">{unit.subtitle}</span>
              </div>
              <h2 className="text-xl font-black mt-2">{unit.title}</h2>
              <p className="text-sm font-bold opacity-90 mt-0.5">{unit.description}</p>
            </div>

            <div className="flex flex-col items-center py-2">
              {unit.nodes.map((node, idx) => (
                <RoadmapNode
                  key={node.id}
                  node={node}
                  index={idx}
                  onStart={onStartLesson}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
