import { useCalendar } from '@/hooks/useCalendarContext';
import { CalendarEvent } from './CalendarEvent';
import { format, compareAsc } from 'date-fns';
import { useMemo } from 'react';

export function CalendarListView() {
  const { scheduledContent, filters } = useCalendar();

  const filteredAndSortedContent = useMemo(() => {
    const filtered = scheduledContent.filter(content => {
      const platformMatch = filters.platforms.length === 0 || 
        content.platforms.some(p => filters.platforms.includes(p));
      
      const statusMatch = filters.statuses.length === 0 || 
        filters.statuses.includes(content.status);
      
      return platformMatch && statusMatch;
    });

    return filtered.sort((a, b) => compareAsc(a.scheduledDateTime, b.scheduledDateTime));
  }, [scheduledContent, filters]);

  // Group content by date
  const groupedContent = useMemo(() => {
    const groups: { [key: string]: typeof filteredAndSortedContent } = {};
    
    filteredAndSortedContent.forEach(content => {
      const dateKey = format(content.scheduledDateTime, 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(content);
    });
    
    return groups;
  }, [filteredAndSortedContent]);

  return (
    <div className="space-y-6">
      {Object.keys(groupedContent).length === 0 ? (
        <div className="bg-card rounded-lg border p-8 text-center">
          <div className="text-lg font-medium text-muted-foreground mb-2">
            No content found
          </div>
          <p className="text-sm text-muted-foreground">
            Try adjusting your filters or create new content to get started.
          </p>
        </div>
      ) : (
        Object.entries(groupedContent).map(([dateKey, content]) => (
          <div key={dateKey} className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold">
                {format(new Date(dateKey), 'EEEE, MMMM d, yyyy')}
              </h3>
              <div className="flex-1 h-px bg-border" />
              <span className="text-sm text-muted-foreground">
                {content.length} {content.length === 1 ? 'post' : 'posts'}
              </span>
            </div>
            
            <div className="grid gap-3">
              {content.map((item) => (
                <div key={item.id} className="bg-card rounded-lg border p-4">
                  <CalendarEvent content={item} view="list" />
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}