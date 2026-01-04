"use client";

import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ContributionDay {
  date: string;
  contributionCount: number;
}

interface GitHubContributions {
  totalContributions: number;
  contributions: ContributionDay[];
}

const getContributionColor = (count: number) => {
  // Light mode colors: white/light gray for zero, progressing to darker shades
  // Dark mode colors: dark gray for zero, progressing to brighter shades
  if (count === 0) {
    return "bg-[#ebedf0] dark:bg-[#161b22]"; // Light gray (light mode) / Dark gray (dark mode) - no contributions
  }
  if (count >= 1 && count <= 9) {
    return "bg-[#b87733] dark:bg-[#3d2914]"; // Light green (light mode) / Dark brown (dark mode)
  }
  if (count >= 10 && count <= 19) {
    return "bg-[#7c4a00] dark:bg-[#7c4a00]"; // Medium green (light mode) / Medium orange-brown (dark mode)
  }
  if (count >= 20 && count <= 29) {
    return "bg-[#c25d00] dark:bg-[#c25d00]"; // Dark green (light mode) / Brighter orange (dark mode)
  }
  return "bg-[#ff8c00] dark:bg-[#ff8c00]"; // Very dark green (light mode) / Bright yellow-orange (dark mode) - 30+ contributions
};

const getContributionLevel = (count: number): number => {
  if (count === 0) return 0;
  if (count >= 1 && count <= 9) return 1;
  if (count >= 10 && count <= 19) return 2;
  if (count >= 20 && count <= 29) return 3;
  return 4;
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function GitHubActivity() {
  const [contributions, setContributions] = useState<GitHubContributions | null>(null);
  const [loading, setLoading] = useState(true);
  const githubUsername = DATA.contact.social.GitHub.url.split('/').pop() || '';

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch(`/api/github-contributions?username=${githubUsername}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch GitHub data');
        }

        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error);
        }

        setContributions({
          totalContributions: data.totalContributions,
          contributions: data.contributions,
        });
      } catch (error) {
        console.error('Error fetching GitHub contributions:', error);
        // Fallback to empty data
        setContributions({
          totalContributions: 0,
          contributions: [],
        });
      } finally {
        setLoading(false);
      }
    };

    if (githubUsername) {
      fetchContributions();
    }
  }, [githubUsername]);

  // Calculate the start date (one year ago from today, aligned to Monday)
  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(today.getFullYear() - 1);
  oneYearAgo.setDate(oneYearAgo.getDate() - (oneYearAgo.getDay() + 6) % 7); // Start of the week (Monday)

  // Group contributions by week (53 weeks in a year)
  const weeks: ContributionDay[][] = [];
  let currentDay = new Date(oneYearAgo);
  
  if (contributions && contributions.contributions.length > 0) {
    // Create a map of dates to contributions for quick lookup
    const contributionMap = new Map<string, ContributionDay>();
    contributions.contributions.forEach(day => {
      if (day.date) {
        contributionMap.set(day.date, day);
      }
    });

    for (let week = 0; week < 53; week++) {
      const weekContributions: ContributionDay[] = [];
      for (let day = 0; day < 7; day++) {
        const dateString = currentDay.toISOString().split('T')[0];
        const dayData = contributionMap.get(dateString);
        weekContributions.push(dayData || { date: dateString, contributionCount: 0 });
        currentDay.setDate(currentDay.getDate() + 1);
      }
      weeks.push(weekContributions);
    }
  } else {
    // Loading state - empty weeks
    for (let i = 0; i < 53; i++) {
      weeks.push(Array(7).fill({ date: '', contributionCount: 0 }));
    }
  }

  // Calculate month positions based on actual dates - show all 12 months
  const calculateMonthPositions = () => {
    const positions: Array<{ month: string; week: number }> = [];
    
    // All 12 months
    const allMonths = months.map((month, index) => ({ month, monthIndex: index }));

    // Find the first day of each month within the year range
    allMonths.forEach(({ month, monthIndex }) => {
      // Try to find the 1st of this month in the current year or next year
      const currentYear = oneYearAgo.getFullYear();
      const checkDate1 = new Date(currentYear, monthIndex, 1);
      const checkDate2 = new Date(currentYear + 1, monthIndex, 1);
      
      // Check which date falls within our range
      let targetDate: Date | null = null;
      if (checkDate1 >= oneYearAgo && checkDate1 <= today) {
        targetDate = checkDate1;
      } else if (checkDate2 >= oneYearAgo && checkDate2 <= today) {
        targetDate = checkDate2;
      }
      
      if (targetDate) {
        // Calculate which week this date falls into
        const daysDiff = Math.floor((targetDate.getTime() - oneYearAgo.getTime()) / (1000 * 60 * 60 * 24));
        const week = Math.floor(daysDiff / 7);
        
        if (week >= 0 && week < 53) {
          // Only add if we haven't already added this month (avoid duplicates)
          if (!positions.some(p => p.month === month)) {
            positions.push({ month, week });
          }
        }
      }
    });

    return positions.sort((a, b) => a.week - b.week);
  };

  const monthPositions = calculateMonthPositions();

  // Calculate total width: 53 weeks * (11px square + 3px gap) = 742px
  const squareSize = 11;
  const gapSize = 3;
  const totalWidth = 53 * (squareSize + gapSize) - gapSize;

  // Determine the year to display based on contributions
  const getDisplayYear = (): number => {
    if (!contributions || contributions.contributions.length === 0) {
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth();
      // If we're in the first 3 months, show previous year (contributions are from last year)
      return currentMonth < 3 ? currentYear - 1 : currentYear;
    }
    
    // Find the most recent contribution date to determine the year
    const dates = contributions.contributions
      .map(c => c.date)
      .filter(d => d)
      .map(d => new Date(d).getFullYear());
    
    if (dates.length > 0) {
      // Use the most common year, or the most recent year if there's significant data
      const yearCounts = dates.reduce((acc, year) => {
        acc[year] = (acc[year] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);
      
      const mostCommonYear = Object.entries(yearCounts)
        .sort(([, a], [, b]) => b - a)[0]?.[0];
      
      return mostCommonYear ? parseInt(mostCommonYear) : new Date().getFullYear();
    }
    
    return new Date().getFullYear();
  };

  const displayYear = getDisplayYear();

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-normal font-instrument">GitHub Activities</h2>
        <Link
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-satoshi font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>Follow</span>
          <Icons.github className="size-4" />
        </Link>
      </div>
      
      <div className="w-full overflow-x-auto">
        <div className="relative" style={{ width: `${totalWidth}px`, minWidth: `${totalWidth}px` }}>
          {/* Month labels - show all 12 months */}
          <div className="flex mb-2 relative h-4">
            {monthPositions.map(({ month, week }) => {
              const position = week * (squareSize + gapSize);
              return (
                <div
                  key={`${month}-${week}`}
                  className="text-xs font-satoshi font-medium text-muted-foreground absolute"
                  style={{ 
                    left: `${position}px`,
                  }}
                >
                  {month}
                </div>
              );
            })}
          </div>
          
          {/* Contribution grid */}
          <div className="flex gap-[3px]" style={{ width: `${totalWidth}px` }}>
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-[3px]">
                {week.map((day, dayIdx) => {
                  const count = day.contributionCount || 0;
                  const date = day.date || '';
                  return (
                    <div
                      key={`${weekIdx}-${dayIdx}`}
                      className={`w-[11px] h-[11px] rounded-[2px] ${getContributionColor(count)} transition-colors hover:ring-1 hover:ring-foreground/20 cursor-pointer ${loading ? 'opacity-50' : ''}`}
                      style={{ flexShrink: 0 }}
                      title={date ? `${count} contributions on ${new Date(date).toLocaleDateString()}` : 'No contributions'}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm font-satoshi font-medium text-muted-foreground">
          {loading ? (
            'Loading...'
          ) : (
            `${contributions?.totalContributions || 0} activities in ${displayYear}`
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-satoshi font-medium text-muted-foreground">Less</span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((level) => {
              // Map level to contribution count for color
              const counts = [0, 5, 15, 25, 35];
              return (
                <div
                  key={level}
                  className={`w-3 h-3 rounded-[2px] ${getContributionColor(counts[level])}`}
                />
              );
            })}
          </div>
          <span className="text-xs font-satoshi font-medium text-muted-foreground">More</span>
        </div>
      </div>
    </div>
  );
}

