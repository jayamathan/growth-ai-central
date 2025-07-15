import React from "react";
import { CalendarIcon, Filter, Download, Settings2 } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface FilterState {
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  channels: string[];
  campaigns: string[];
}

interface FilterControlsProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableChannels: string[];
  availableCampaigns: string[];
  onExport: (format: 'pdf' | 'csv') => void;
  onCustomizeWidgets: () => void;
}

export function FilterControls({
  filters,
  onFiltersChange,
  availableChannels,
  availableCampaigns,
  onExport,
  onCustomizeWidgets
}: FilterControlsProps) {
  const clearFilters = () => {
    onFiltersChange({
      dateRange: { from: undefined, to: undefined },
      channels: [],
      campaigns: []
    });
  };

  const toggleChannel = (channel: string) => {
    const updatedChannels = filters.channels.includes(channel)
      ? filters.channels.filter(c => c !== channel)
      : [...filters.channels, channel];
    
    onFiltersChange({
      ...filters,
      channels: updatedChannels
    });
  };

  const toggleCampaign = (campaign: string) => {
    const updatedCampaigns = filters.campaigns.includes(campaign)
      ? filters.campaigns.filter(c => c !== campaign)
      : [...filters.campaigns, campaign];
    
    onFiltersChange({
      ...filters,
      campaigns: updatedCampaigns
    });
  };

  const hasActiveFilters = filters.dateRange.from || filters.dateRange.to || 
                          filters.channels.length > 0 || filters.campaigns.length > 0;

  return (
    <Card className="p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        {/* Date Range Filter */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Date Range:</span>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="min-w-[200px] justify-start">
                <CalendarIcon className="w-4 h-4 mr-2" />
                {filters.dateRange.from ? (
                  filters.dateRange.to ? (
                    `${format(filters.dateRange.from, "MMM dd")} - ${format(filters.dateRange.to, "MMM dd")}`
                  ) : (
                    format(filters.dateRange.from, "MMM dd, yyyy")
                  )
                ) : (
                  "Pick a date range"
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                selected={{
                  from: filters.dateRange.from,
                  to: filters.dateRange.to
                }}
                onSelect={(range) => 
                  onFiltersChange({
                    ...filters,
                    dateRange: { from: range?.from, to: range?.to }
                  })
                }
                numberOfMonths={2}
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Channel Filter */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Channels:</span>
          <Select onValueChange={toggleChannel}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Select channels" />
            </SelectTrigger>
            <SelectContent>
              {availableChannels.map(channel => (
                <SelectItem key={channel} value={channel}>
                  {channel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Campaign Filter */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Campaigns:</span>
          <Select onValueChange={toggleCampaign}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Select campaigns" />
            </SelectTrigger>
            <SelectContent>
              {availableCampaigns.map(campaign => (
                <SelectItem key={campaign} value={campaign}>
                  {campaign}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={onCustomizeWidgets}
            className="gap-2"
          >
            <Settings2 className="w-4 h-4" />
            Customize
          </Button>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48" align="end">
              <div className="grid gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onExport('pdf')}
                  className="justify-start"
                >
                  Export as PDF
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onExport('csv')}
                  className="justify-start"
                >
                  Export as CSV
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="gap-2 text-muted-foreground"
            >
              <Filter className="w-4 h-4" />
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t">
          {filters.channels.map(channel => (
            <Badge
              key={channel}
              variant="secondary"
              className="gap-1 cursor-pointer"
              onClick={() => toggleChannel(channel)}
            >
              {channel}
              <span className="text-xs">×</span>
            </Badge>
          ))}
          {filters.campaigns.map(campaign => (
            <Badge
              key={campaign}
              variant="secondary"
              className="gap-1 cursor-pointer"
              onClick={() => toggleCampaign(campaign)}
            >
              {campaign}
              <span className="text-xs">×</span>
            </Badge>
          ))}
        </div>
      )}
    </Card>
  );
}