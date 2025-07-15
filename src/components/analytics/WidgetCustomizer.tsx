import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { GripVertical, Eye, EyeOff, Settings, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export interface WidgetConfig {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
  size: 'small' | 'medium' | 'large';
  benchmark?: {
    enabled: boolean;
    value: number;
    label: string;
  };
}

interface WidgetCustomizerProps {
  open: boolean;
  onClose: () => void;
  widgets: WidgetConfig[];
  onWidgetsChange: (widgets: WidgetConfig[]) => void;
}

export function WidgetCustomizer({
  open,
  onClose,
  widgets,
  onWidgetsChange
}: WidgetCustomizerProps) {
  const [localWidgets, setLocalWidgets] = useState<WidgetConfig[]>(widgets);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(localWidgets);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedWidgets = items.map((item, index) => ({
      ...item,
      order: index
    }));

    setLocalWidgets(updatedWidgets);
  };

  const toggleWidget = (id: string) => {
    setLocalWidgets(prev => 
      prev.map(widget => 
        widget.id === id 
          ? { ...widget, enabled: !widget.enabled }
          : widget
      )
    );
  };

  const updateWidgetSize = (id: string, size: 'small' | 'medium' | 'large') => {
    setLocalWidgets(prev => 
      prev.map(widget => 
        widget.id === id 
          ? { ...widget, size }
          : widget
      )
    );
  };

  const toggleBenchmark = (id: string) => {
    setLocalWidgets(prev => 
      prev.map(widget => 
        widget.id === id 
          ? { 
              ...widget, 
              benchmark: {
                ...widget.benchmark,
                enabled: !widget.benchmark?.enabled
              } as any
            }
          : widget
      )
    );
  };

  const handleSave = () => {
    onWidgetsChange(localWidgets);
    onClose();
  };

  const handleReset = () => {
    // Reset to default configuration
    const defaultWidgets: WidgetConfig[] = [
      { id: 'overview', title: 'Overview Metrics', enabled: true, order: 0, size: 'large' },
      { id: 'channels', title: 'Channel Performance', enabled: true, order: 1, size: 'large' },
      { id: 'content', title: 'Content Analytics', enabled: true, order: 2, size: 'medium' },
      { id: 'audience', title: 'Audience Insights', enabled: true, order: 3, size: 'medium' },
      { id: 'competitor', title: 'Competitor Intelligence', enabled: true, order: 4, size: 'medium' },
      { id: 'predictive', title: 'Predictive Analytics', enabled: true, order: 5, size: 'large' }
    ];
    setLocalWidgets(defaultWidgets);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Customize Dashboard Widgets</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              Drag to reorder, toggle visibility, and configure widget settings.
            </p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset to Default
            </Button>
          </div>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="widgets">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-2"
                >
                  {localWidgets
                    .sort((a, b) => a.order - b.order)
                    .map((widget, index) => (
                      <Draggable
                        key={widget.id}
                        draggableId={widget.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <Card
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className={`transition-colors ${
                              snapshot.isDragging 
                                ? 'shadow-lg bg-accent' 
                                : ''
                            }`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div
                                    {...provided.dragHandleProps}
                                    className="cursor-grab active:cursor-grabbing"
                                  >
                                    <GripVertical className="w-5 h-5 text-muted-foreground" />
                                  </div>
                                  
                                  <div className="flex items-center gap-2">
                                    <Switch
                                      checked={widget.enabled}
                                      onCheckedChange={() => toggleWidget(widget.id)}
                                    />
                                    {widget.enabled ? (
                                      <Eye className="w-4 h-4 text-green-600" />
                                    ) : (
                                      <EyeOff className="w-4 h-4 text-muted-foreground" />
                                    )}
                                  </div>
                                  
                                  <div>
                                    <h4 className="font-medium">{widget.title}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      Order: {widget.order + 1}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  {/* Size Selection */}
                                  <div className="flex gap-1">
                                    {(['small', 'medium', 'large'] as const).map(size => (
                                      <Button
                                        key={size}
                                        variant={widget.size === size ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => updateWidgetSize(widget.id, size)}
                                        className="text-xs"
                                      >
                                        {size[0].toUpperCase()}
                                      </Button>
                                    ))}
                                  </div>

                                  {/* Benchmark Toggle */}
                                  <div className="flex items-center gap-2">
                                    <Label htmlFor={`benchmark-${widget.id}`} className="text-xs">
                                      Benchmark
                                    </Label>
                                    <Switch
                                      id={`benchmark-${widget.id}`}
                                      checked={widget.benchmark?.enabled || false}
                                      onCheckedChange={() => toggleBenchmark(widget.id)}
                                      disabled={!widget.enabled}
                                    />
                                  </div>
                                </div>
                              </div>

                              {widget.benchmark?.enabled && (
                                <div className="mt-3 p-2 bg-muted rounded-md">
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                      Benchmark: {widget.benchmark.value}% 
                                      {widget.benchmark.label && ` (${widget.benchmark.label})`}
                                    </Badge>
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}