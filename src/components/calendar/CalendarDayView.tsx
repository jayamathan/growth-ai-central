import { useCalendar } from '@/hooks/useCalendarContext';
import { CalendarEvent } from './CalendarEvent';
import { format, isSameDay, isToday } from 'date-fns';

export function CalendarDayView() {
  const { currentDate, scheduledContent, filters } = useCalendar();

  const filteredContent = scheduledContent.filter(content => {
    const platformMatch = filters.platforms.length === 0 || 
      content.platforms.some(p => filters.platforms.includes(p));
    
    const statusMatch = filters.statuses.length === 0 || 
      filters.statuses.includes(content.status);
    
    const dayMatch = isSameDay(content.scheduledDateTime, currentDate);
    
    return platformMatch && statusMatch && dayMatch;
  });

  const isDayToday = isToday(currentDate);

  // Generate hour slots (8 AM to 8 PM for demonstration)
  const hourSlots = Array.from({ length: 13 }, (_, i) => i + 8);

  const getContentForHour = (hour: number) => {
    return filteredContent.filter(content => {
      const contentHour = content.scheduledDateTime.getHours();
      return contentHour === hour;
    });
  };

  return (
    <div className="bg-card rounded-lg border">
      {/* Day Header */}
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div
            className={`text-3xl font-bold ${
              isDayToday
                ? 'bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center'
                : ''
            }`}
          >
            {format(currentDate, 'd')}
          </div>
          <div>
            <div className="text-lg font-semibold">
              {format(currentDate, 'EEEE')}
            </div>
            <div className="text-sm text-muted-foreground">
              {format(currentDate, 'MMMM yyyy')}
            </div>
          </div>
        </div>
      </div>

      {/* Hour Slots */}
      <div className="divide-y">
        {hourSlots.map((hour) => {
          const hourContent = getContentForHour(hour);
          
          return (
            <div key={hour} className="flex">
              <div className="w-20 p-4 text-sm text-muted-foreground text-right border-r">
                {format(new Date().setHours(hour, 0, 0, 0), 'h:mm a')}
              </div>
              <div className="flex-1 p-4 min-h-16 space-y-2">
                {hourContent.map((content) => (
                  <CalendarEvent
                    key={content.id}
                    content={content}
                    view="day"
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* All Day Events */}
      {filteredContent.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          <div className="text-lg font-medium mb-2">No content scheduled</div>
          <p className="text-sm">Create new content to get started with your calendar.</p>
        </div>
      )}
    </div>
  );
}