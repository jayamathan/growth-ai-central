import { useCalendar } from '@/hooks/useCalendarContext';
import { CalendarMonthView } from './CalendarMonthView';
import { CalendarWeekView } from './CalendarWeekView';
import { CalendarDayView } from './CalendarDayView';
import { CalendarListView } from './CalendarListView';

export function CalendarGrid() {
  const { currentView } = useCalendar();

  switch (currentView) {
    case 'month':
      return <CalendarMonthView />;
    case 'week':
      return <CalendarWeekView />;
    case 'day':
      return <CalendarDayView />;
    case 'list':
      return <CalendarListView />;
    default:
      return <CalendarMonthView />;
  }
}