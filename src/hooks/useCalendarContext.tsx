import React, { createContext, useContext, useState, ReactNode } from 'react';
import { addDays, startOfDay } from 'date-fns';
import { ScheduledContent, CalendarView, CalendarFilters, CalendarContextType } from '@/types/calendar';

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

// Mock data for demonstration
const mockScheduledContent: ScheduledContent[] = [
  {
    id: '1',
    title: 'LinkedIn Post about AI Trends',
    content: 'Exploring the latest AI trends in content creation and how they impact businesses.',
    contentType: 'linkedin',
    platforms: ['linkedin'],
    scheduledDateTime: addDays(new Date(), 1),
    status: 'scheduled',
    tags: ['AI', 'trends', 'business'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Instagram Story - Behind the Scenes',
    content: 'Behind the scenes look at our content creation process.',
    contentType: 'instagram',
    platforms: ['instagram'],
    scheduledDateTime: addDays(new Date(), 2),
    status: 'scheduled',
    tags: ['behind-the-scenes', 'process'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Twitter Thread - Marketing Tips',
    content: 'A comprehensive thread about modern marketing strategies.',
    contentType: 'twitter',
    platforms: ['twitter'],
    scheduledDateTime: addDays(new Date(), 3),
    status: 'scheduled',
    tags: ['marketing', 'tips', 'strategy'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [scheduledContent, setScheduledContent] = useState<ScheduledContent[]>(mockScheduledContent);
  const [currentView, setCurrentView] = useState<CalendarView>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filters, setFilters] = useState<CalendarFilters>({
    platforms: [],
    statuses: [],
    contentTypes: [],
  });

  const addContent = (content: Omit<ScheduledContent, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newContent: ScheduledContent = {
      ...content,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setScheduledContent(prev => [...prev, newContent]);
  };

  const updateContent = (id: string, updates: Partial<ScheduledContent>) => {
    setScheduledContent(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date() }
          : item
      )
    );
  };

  const deleteContent = (id: string) => {
    setScheduledContent(prev => prev.filter(item => item.id !== id));
  };

  const rescheduleContent = (id: string, newDateTime: Date) => {
    updateContent(id, { scheduledDateTime: newDateTime });
  };

  const value: CalendarContextType = {
    scheduledContent,
    currentView,
    currentDate,
    filters,
    setCurrentView,
    setCurrentDate,
    setFilters,
    addContent,
    updateContent,
    deleteContent,
    rescheduleContent,
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}