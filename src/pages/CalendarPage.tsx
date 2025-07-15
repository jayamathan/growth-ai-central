import { CalendarProvider } from '@/hooks/useCalendarContext';
import { CalendarHeader } from '@/components/calendar/CalendarHeader';
import { CalendarGrid } from '@/components/calendar/CalendarGrid';
import { CalendarFilters } from '@/components/calendar/CalendarFilters';

const CalendarPage = () => {
  return (
    <CalendarProvider>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
          <p className="text-muted-foreground mt-2">
            Plan, schedule, and manage your content across all platforms
          </p>
        </div>
        
        <div className="space-y-4">
          <CalendarHeader />
          <CalendarFilters />
          <CalendarGrid />
        </div>
      </div>
    </CalendarProvider>
  );
};

export default CalendarPage;