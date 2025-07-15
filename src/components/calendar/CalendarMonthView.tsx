import { useCalendar } from '@/hooks/useCalendarContext';
import { CalendarEvent } from './CalendarEvent';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  format, 
  isSameMonth,
  isSameDay,
  isToday
} from 'date-fns';
import { useDndContext, DndContext, DragEndEvent } from '@dnd-kit/core';
import { useMemo } from 'react';

export function CalendarMonthView() {
  const { currentDate, scheduledContent, filters, rescheduleContent } = useCalendar();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const filteredContent = useMemo(() => {
    return scheduledContent.filter(content => {
      const platformMatch = filters.platforms.length === 0 || 
        content.platforms.some(p => filters.platforms.includes(p));
      
      const statusMatch = filters.statuses.length === 0 || 
        filters.statuses.includes(content.status);
      
      return platformMatch && statusMatch;
    });
  }, [scheduledContent, filters]);

  const getContentForDay = (day: Date) => {
    return filteredContent.filter(content =>
      isSameDay(content.scheduledDateTime, day)
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over || !active.id) return;
    
    const contentId = active.id as string;
    const newDate = new Date(over.id as string);
    
    rescheduleContent(contentId, newDate);
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="bg-card rounded-lg border">
        {/* Calendar Header */}
        <div className="grid grid-cols-7 border-b">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div
              key={day}
              className="p-4 text-sm font-medium text-center text-muted-foreground border-r last:border-r-0"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => {
            const dayContent = getContentForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isDayToday = isToday(day);

            return (
              <div
                key={day.toISOString()}
                className={`min-h-32 p-2 border-r border-b last:border-r-0 ${
                  index >= calendarDays.length - 7 ? 'border-b-0' : ''
                } ${
                  isCurrentMonth ? 'bg-background' : 'bg-muted/20'
                }`}
                id={day.toISOString()}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-sm ${
                      isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                    } ${
                      isDayToday
                        ? 'bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center font-medium'
                        : ''
                    }`}
                  >
                    {format(day, 'd')}
                  </span>
                </div>

                <div className="space-y-1">
                  {dayContent.slice(0, 3).map((content) => (
                    <CalendarEvent
                      key={content.id}
                      content={content}
                      view="month"
                    />
                  ))}
                  {dayContent.length > 3 && (
                    <div className="text-xs text-muted-foreground px-2 py-1">
                      +{dayContent.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DndContext>
  );
}