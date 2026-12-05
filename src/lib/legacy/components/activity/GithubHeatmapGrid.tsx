import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContributionDay } from '../../hooks/useGithubContributions';

interface GithubHeatmapGridProps {
  contributions: ContributionDay[];
  loading: boolean;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatIndonesianDate = (dateString: string): string => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

const getBeachLevelColor = (level: number): string => {
  switch (level) {
    case 1:
      return 'bg-[#0E2F4D] border-[#1E4A6B] hover:bg-[#123A5C]';
    case 2:
      return 'bg-[#125E82] border-[#1D7A9E] hover:bg-[#176E94]';
    case 3:
      return 'bg-[#0EA5E9] border-[#38BDF8]/80 hover:bg-[#38BDF8]';
    case 4:
      return 'bg-[#7DD3FC] border-[#BAE6FD] hover:bg-[#BAE6FD]';
    case 0:
    default:
      return 'bg-[#0B1120] border-[#1E3050] hover:border-[#38BDF8]/60';
  }
};

export const GithubHeatmapGrid: React.FC<GithubHeatmapGridProps> = ({ contributions, loading }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{
    date: string;
    count: number;
    posX: number;
    posY: number;
  } | null>(null);

  // auto scroll to latest contribution weeks on mobile screen
  useEffect(() => {
    if (containerRef.current) {
      const scrollEl = containerRef.current.querySelector('.heatmap-scroll-wrapper');
      if (scrollEl && window.innerWidth < 640) {
        scrollEl.scrollLeft = scrollEl.scrollWidth;
      }
    }
  }, [contributions, loading]);

  if (loading) {
    return (
      <div className="w-full overflow-x-auto py-8">
        <div className="min-w-[750px] flex flex-col gap-2.5 animate-pulse">
          <div className="h-4 w-40 bg-[#1E3050] rounded-md mb-2" />
          <div className="grid grid-flow-col grid-rows-7 gap-1.5">
            {Array.from({ length: 364 }).map((_, idx) => (
              <div key={idx} className="w-3.5 h-3.5 rounded-[3px] bg-[#0B1120] border border-[#1E3050]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // group contributions into calendar weeks
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  contributions.forEach((day, index) => {
    currentWeek.push(day);
    const dayOfWeek = new Date(day.date).getDay();
    if (dayOfWeek === 6 || index === contributions.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  // calculate column positions for month labels with minimum spacing to prevent collision
  const monthLabels: { month: string; colIndex: number }[] = [];
  let previousMonth = -1;
  let lastColIdx = -10;

  weeks.forEach((week, colIdx) => {
    const firstDayOfWeek = week[0];
    if (firstDayOfWeek) {
      const monthIndex = new Date(firstDayOfWeek.date).getMonth();
      if (monthIndex !== previousMonth && colIdx - lastColIdx >= 3) {
        monthLabels.push({
          month: MONTH_NAMES[monthIndex],
          colIndex: colIdx
        });
        previousMonth = monthIndex;
        lastColIdx = colIdx;
      }
    }
  });

  const handleCellMouseEnter = (day: ContributionDay, event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const cellRect = event.currentTarget.getBoundingClientRect();

    setHoveredCell({
      date: day.date,
      count: day.count,
      posX: cellRect.left - containerRect.left + cellRect.width / 2,
      posY: cellRect.top - containerRect.top
    });
  };

  return (
    <div ref={containerRef} className="relative w-full rounded-2xl border border-[#1E3050] bg-[#0B1120]/75 p-3.5 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:p-6">
      <AnimatePresence>
        {hoveredCell && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.12 }}
            style={{
              left: `${hoveredCell.posX}px`,
              top: `${hoveredCell.posY - 44}px`,
              transform: 'translateX(-50%)'
            }}
            className="pointer-events-none absolute z-50 whitespace-nowrap rounded-xl border border-[#38BDF8]/40 bg-[#0F1A2A] px-3 py-1.5 text-sm font-mono text-[#E2E8F0] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
          >
            <span className="font-bold text-[#7DD3FC]">
              {hoveredCell.count === 0 ? 'No contributions' : `${hoveredCell.count} contributions`}
            </span>
            <span className="mx-1.5 text-[#64748B]">•</span>
            <span className="text-[#CBD5E1]">{formatIndonesianDate(hoveredCell.date)}</span>
            {/* tooltip caret */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-[6px] border-t-[#0F1A2A]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="heatmap-scroll-wrapper overflow-x-auto pb-2 select-none no-scrollbar sm:scrollbar-thin">
        <div className="min-w-[760px] flex flex-col">
          {/* month headers */}
          <div className="flex text-sm font-mono font-bold text-[#38BDF8] mb-2.5 pl-8">
            {weeks.map((_, colIdx) => {
              const matchedMonth = monthLabels.find((m) => m.colIndex === colIdx);
              return (
                <div key={colIdx} className="w-3.5 shrink-0 mr-1 text-center">
                  {matchedMonth ? matchedMonth.month : ''}
                </div>
              );
            })}
          </div>

          {/* grid body with day labels */}
          <div className="flex items-start">
            {/* day of week indicators */}
            <div className="flex flex-col justify-between h-[116px] pr-3 text-xs font-mono font-bold text-[#94A3B8]">
              <span>Sen</span>
              <span>Rab</span>
              <span>Jum</span>
            </div>

            {/* calendar */}
            <div className="flex gap-1">
              {weeks.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1 shrink-0">
                  {week.map((day) => {
                    const isHovered = hoveredCell?.date === day.date;
                    return (
                      <div
                        key={day.date}
                        className={`w-3.5 h-3.5 rounded-[3px] border cursor-pointer transition-transform duration-100 ${getBeachLevelColor(
                          day.level
                        )} ${isHovered ? 'scale-125 ring-2 ring-[#7DD3FC] z-20' : 'z-10'}`}
                        onMouseEnter={(e) => handleCellMouseEnter(day, e)}
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="mt-3.5 sm:mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#94A3B8] font-mono pt-3 border-t border-[#1E3A5F]">
        <span className="text-xs sm:text-sm text-[#38BDF8] font-medium">
          Automatically synced with GitHub history
        </span>

        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          <span className="text-xs sm:text-sm mr-1 text-[#94A3B8]">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-3 h-3 rounded-[3px] border ${getBeachLevelColor(level)}`}
            />
          ))}
          <span className="text-xs sm:text-sm ml-1 text-[#94A3B8]">More</span>
        </div>
      </div>
    </div>
  );
};
