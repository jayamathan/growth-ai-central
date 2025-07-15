export interface ScheduledContent {
  id: string;
  title: string;
  content: string;
  contentType: 'blog' | 'linkedin' | 'instagram' | 'twitter';
  platforms: string[];
  scheduledDateTime: Date;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  thumbnailUrl?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type CalendarView = 'month' | 'week' | 'day' | 'list';

export interface CalendarFilters {
  platforms: string[];
  statuses: string[];
  contentTypes: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface CalendarContextType {
  scheduledContent: ScheduledContent[];
  currentView: CalendarView;
  currentDate: Date;
  filters: CalendarFilters;
  setCurrentView: (view: CalendarView) => void;
  setCurrentDate: (date: Date) => void;
  setFilters: (filters: CalendarFilters) => void;
  addContent: (content: Omit<ScheduledContent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateContent: (id: string, updates: Partial<ScheduledContent>) => void;
  deleteContent: (id: string) => void;
  rescheduleContent: (id: string, newDateTime: Date) => void;
}