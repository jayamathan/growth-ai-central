import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCalendar } from '@/hooks/useCalendarContext';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { format, addMonths, subMonths, addWeeks, subWeeks, addDays, subDays } from 'date-fns';

export function CalendarHeader() {
  const { currentView, currentDate, setCurrentView, setCurrentDate } = useCalendar();

  const navigateDate = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      switch (currentView) {
        case 'month':
          setCurrentDate(subMonths(currentDate, 1));
          break;
        case 'week':
          setCurrentDate(subWeeks(currentDate, 1));
          break;
        case 'day':
          setCurrentDate(subDays(currentDate, 1));
          break;
      }
    } else {
      switch (currentView) {
        case 'month':
          setCurrentDate(addMonths(currentDate, 1));
          break;
        case 'week':
          setCurrentDate(addWeeks(currentDate, 1));
          break;
        case 'day':
          setCurrentDate(addDays(currentDate, 1));
          break;
      }
    }
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getDateDisplay = () => {
    switch (currentView) {
      case 'month':
        return format(currentDate, 'MMMM yyyy');
      case 'week':
        return format(currentDate, 'MMM dd, yyyy');
      case 'day':
        return format(currentDate, 'EEEE, MMMM dd, yyyy');
      default:
        return format(currentDate, 'MMMM yyyy');
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateDate('prev')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            onClick={goToToday}
            className="px-4"
          >
            Today
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateDate('next')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">{getDateDisplay()}</h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex bg-muted rounded-lg p-1">
          {(['month', 'week', 'day', 'list'] as const).map((view) => (
            <Button
              key={view}
              variant={currentView === view ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentView(view)}
              className="capitalize"
            >
              {view}
            </Button>
          ))}
        </div>
        
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Content
        </Button>
      </div>
    </div>
  );
}