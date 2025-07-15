import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PerformanceMetric {
  name: string;
  value: number;
  target?: number;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: number;
  color?: string;
}

interface PerformanceChartProps {
  title: string;
  metrics: PerformanceMetric[];
  icon?: LucideIcon;
  description?: string;
  className?: string;
  showTrends?: boolean;
}

export const PerformanceChart = ({
  title,
  metrics,
  icon: Icon,
  description,
  className,
  showTrends = true,
}: PerformanceChartProps) => {
  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3" />;
      case 'down':
        return <TrendingDown className="h-3 w-3" />;
      default:
        return <Minus className="h-3 w-3" />;
    }
  };

  const getTrendColor = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'text-brand-success';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getProgressColor = (value: number, target?: number) => {
    if (!target) return '';
    
    if (value >= target) return 'bg-brand-success';
    if (value >= target * 0.8) return 'bg-brand-warning';
    return 'bg-destructive';
  };

  return (
    <Card className={cn('bg-gradient-card border-0 shadow-card', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5" />}
          {title}
        </CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{metric.name}</span>
                  {showTrends && metric.trend && metric.trendValue && (
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "flex items-center gap-1 text-xs",
                        getTrendColor(metric.trend)
                      )}
                    >
                      {getTrendIcon(metric.trend)}
                      {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{metric.value}%</span>
                  {metric.target && (
                    <span className="text-xs text-muted-foreground">
                      / {metric.target}%
                    </span>
                  )}
                </div>
              </div>
              <Progress 
                value={metric.value} 
                className={cn(
                  "h-2",
                  getProgressColor(metric.value, metric.target)
                )}
              />
              {metric.target && (
                <div className="text-xs text-muted-foreground">
                  {metric.value >= metric.target ? (
                    <span className="text-brand-success">✓ Target achieved</span>
                  ) : (
                    <span>
                      {(metric.target - metric.value).toFixed(1)}% to target
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};