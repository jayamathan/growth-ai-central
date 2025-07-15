import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCalendar } from '@/hooks/useCalendarContext';
import { Filter, X } from 'lucide-react';
import { useState } from 'react';

const platformOptions = [
  { id: 'linkedin', label: 'LinkedIn', color: 'bg-blue-500' },
  { id: 'instagram', label: 'Instagram', color: 'bg-pink-500' },
  { id: 'twitter', label: 'Twitter', color: 'bg-sky-500' },
  { id: 'blog', label: 'Blog', color: 'bg-green-500' },
];

const statusOptions = [
  { id: 'draft', label: 'Draft', color: 'bg-gray-500' },
  { id: 'scheduled', label: 'Scheduled', color: 'bg-blue-500' },
  { id: 'published', label: 'Published', color: 'bg-green-500' },
  { id: 'failed', label: 'Failed', color: 'bg-red-500' },
];

export function CalendarFilters() {
  const { filters, setFilters } = useCalendar();
  const [showFilters, setShowFilters] = useState(false);

  const togglePlatform = (platformId: string) => {
    const newPlatforms = filters.platforms.includes(platformId)
      ? filters.platforms.filter(p => p !== platformId)
      : [...filters.platforms, platformId];
    
    setFilters({ ...filters, platforms: newPlatforms });
  };

  const toggleStatus = (statusId: string) => {
    const newStatuses = filters.statuses.includes(statusId)
      ? filters.statuses.filter(s => s !== statusId)
      : [...filters.statuses, statusId];
    
    setFilters({ ...filters, statuses: newStatuses });
  };

  const clearAllFilters = () => {
    setFilters({
      platforms: [],
      statuses: [],
      contentTypes: [],
    });
  };

  const hasActiveFilters = filters.platforms.length > 0 || filters.statuses.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2 px-1.5 py-0 text-xs">
              {filters.platforms.length + filters.statuses.length}
            </Badge>
          )}
        </Button>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
          >
            <X className="h-4 w-4 mr-1" />
            Clear all
          </Button>
        )}
      </div>

      {showFilters && (
        <div className="border rounded-lg p-4 space-y-4 bg-card">
          <div>
            <h4 className="text-sm font-medium mb-2">Platforms</h4>
            <div className="flex flex-wrap gap-2">
              {platformOptions.map((platform) => (
                <Button
                  key={platform.id}
                  variant={filters.platforms.includes(platform.id) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => togglePlatform(platform.id)}
                  className="h-8"
                >
                  <div
                    className={`w-2 h-2 rounded-full mr-2 ${platform.color}`}
                  />
                  {platform.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2">Status</h4>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((status) => (
                <Button
                  key={status.id}
                  variant={filters.statuses.includes(status.id) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => toggleStatus(status.id)}
                  className="h-8"
                >
                  <div
                    className={`w-2 h-2 rounded-full mr-2 ${status.color}`}
                  />
                  {status.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}