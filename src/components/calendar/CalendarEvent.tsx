import { ScheduledContent, CalendarView } from '@/types/calendar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { MoreHorizontal, Clock, Calendar, ExternalLink } from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface CalendarEventProps {
  content: ScheduledContent;
  view: CalendarView;
}

const platformColors = {
  linkedin: 'bg-blue-500',
  instagram: 'bg-pink-500',
  twitter: 'bg-sky-500',
  blog: 'bg-green-500',
};

const statusColors = {
  draft: 'bg-gray-500',
  scheduled: 'bg-blue-500',
  published: 'bg-green-500',
  failed: 'bg-red-500',
};

export function CalendarEvent({ content, view }: CalendarEventProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: content.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  const getPlatformColor = (platform: string) => {
    return platformColors[platform as keyof typeof platformColors] || 'bg-gray-500';
  };

  const getStatusColor = (status: string) => {
    return statusColors[status as keyof typeof statusColors] || 'bg-gray-500';
  };

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (view === 'month') {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="bg-card border rounded px-2 py-1 text-xs cursor-grab hover:shadow-sm transition-shadow"
      >
        <div className="flex items-center gap-1 mb-1">
          <div
            className={`w-2 h-2 rounded-full ${getPlatformColor(content.contentType)}`}
          />
          <span className="font-medium truncate">
            {truncateText(content.title, 20)}
          </span>
        </div>
        <div className="text-muted-foreground">
          {format(content.scheduledDateTime, 'HH:mm')}
        </div>
      </div>
    );
  }

  if (view === 'week' || view === 'day') {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="bg-card border rounded p-2 cursor-grab hover:shadow-sm transition-shadow"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div
                className={`w-2 h-2 rounded-full ${getPlatformColor(content.contentType)}`}
              />
              <span className="font-medium text-sm truncate">
                {content.title}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              {format(content.scheduledDateTime, 'HH:mm')}
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Calendar className="h-4 w-4 mr-2" />
                Reschedule
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">
            {format(content.scheduledDateTime, 'HH:mm')}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium truncate">{content.title}</h4>
            <Badge variant="outline" className="capitalize">
              {content.contentType}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground truncate">
            {truncateText(content.content, 100)}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {content.platforms.map((platform) => (
              <div
                key={platform}
                className={`w-3 h-3 rounded-full ${getPlatformColor(platform)}`}
                title={platform}
              />
            ))}
          </div>
          <Badge
            variant="outline"
            className={`text-white ${getStatusColor(content.status)}`}
          >
            {content.status}
          </Badge>
        </div>
      </div>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <ExternalLink className="h-4 w-4 mr-2" />
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Calendar className="h-4 w-4 mr-2" />
            Reschedule
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}