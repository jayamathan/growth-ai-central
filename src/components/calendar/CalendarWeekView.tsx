import { useCalendar } from '@/hooks/useCalendarContext';
import { CalendarEvent } from './CalendarEvent';
import { 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  format, 
  isSameDay,
  isToday
} from 'date-fns';

export function CalendarWeekView() {
  const { currentDate, scheduledContent, filters } = useCalendar();

  const weekStart = startOfWeek(currentDate);
  const weekEnd = endOfWeek(currentDate);
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const filteredContent = scheduledContent.filter(content => {
    const platformMatch = filters.platforms.length === 0 || 
      content.platforms.some(p => filters.platforms.includes(p));
    
    const statusMatch = filters.statuses.length === 0 || 
      filters.statuses.includes(content.status);
    
    return platformMatch && statusMatch;
  });

  const getContentForDay = (day: Date) => {
    return filteredContent.filter(content =>
      isSameDay(content.scheduledDateTime, day)
    );
  };

  return (
    <div className="bg-card rounded-lg border">
      {/* Week Header */}
      <div className="grid grid-cols-7 border-b">
        {weekDays.map((day) => {
          const isDayToday = isToday(day);
          
          return (
            <div
              key={day.toISOString()}
              className="p-4 text-center border-r last:border-r-0"
            >
              <div className="text-sm text-muted-foreground">
                {format(day, 'EEE')}
              </div>
              <div
                className={`text-lg font-semibold mt-1 ${
                  isDayToday
                    ? 'bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center mx-auto'
                    : ''
                }`}
              >
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 min-h-96">
        {weekDays.map((day) => {
          const dayContent = getContentForDay(day);

          return (
            <div
              key={day.toISOString()}
              className="p-3 border-r last:border-r-0 space-y-2"
            >
              {dayContent.map((content) => (
                <CalendarEvent
                  key={content.id}
                  content={content}
                  view="week"
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}