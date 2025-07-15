import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'stable';
  description?: string;
  className?: string;
  size?: 'default' | 'small' | 'large';
}

export const MetricsCard = ({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  trend = 'stable',
  description,
  className,
  size = 'default',
}: MetricsCardProps) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3" />;
      case 'down':
        return <TrendingDown className="h-3 w-3" />;
      default:
        return <Minus className="h-3 w-3" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-brand-success';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getCardSize = () => {
    switch (size) {
      case 'small':
        return 'p-3';
      case 'large':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  const getValueSize = () => {
    switch (size) {
      case 'small':
        return 'text-lg';
      case 'large':
        return 'text-3xl';
      default:
        return 'text-2xl';
    }
  };

  return (
    <Card className={cn('bg-gradient-card border-0 shadow-card', className)}>
      <CardContent className={getCardSize()}>
        <div className="flex items-center justify-between mb-2">
          <Icon className={cn(
            "text-muted-foreground",
            size === 'small' ? 'h-4 w-4' : size === 'large' ? 'h-6 w-6' : 'h-5 w-5'
          )} />
          {(change !== undefined || changeLabel) && (
            <Badge 
              variant="secondary" 
              className={cn(
                "flex items-center gap-1 text-xs",
                getTrendColor()
              )}
            >
              {getTrendIcon()}
              {changeLabel || (change !== undefined ? `${change > 0 ? '+' : ''}${change}%` : '')}
            </Badge>
          )}
        </div>
        
        <div className={cn("font-bold mb-1", getValueSize())}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        
        <div className={cn(
          "text-muted-foreground font-medium",
          size === 'small' ? 'text-xs' : size === 'large' ? 'text-base' : 'text-sm'
        )}>
          {title}
        </div>
        
        {description && (
          <div className={cn(
            "text-muted-foreground mt-1",
            size === 'small' ? 'text-xs' : 'text-sm'
          )}>
            {description}
          </div>
        )}
      </CardContent>
    </Card>
  );
};