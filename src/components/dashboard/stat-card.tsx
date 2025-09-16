import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Add this type and data
type TimeRange = {
  value: string;
  label: string;
};


interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  trend?: {
    value: number;
    label: string;
    direction: 'up' | 'down';
  };
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  description,
  trend,
  className,
}: StatCardProps) {

  const timeRanges: TimeRange[] = [
    { value: "h", label: "Hours" },
    { value: "d", label: "Days" },
    // { value: "30d", label: "Last 30 days" },
  ];
  return (
    <Card className={cn('', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div>
          {icon}

        </div>
      </CardHeader>
      <CardContent 
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
      >
        <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          // gap: '10px',
        }}
        >
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
        {trend && (
          <div
            className={cn(
              'mt-2 flex items-center text-xs',
              trend.direction === 'up'
                ? 'text-success'
                : 'text-destructive'
            )}
          >
            {trend.direction === 'up' ? '↑' : '↓'} {trend.value}%
            <span className="text-muted-foreground ml-1">{trend.label}</span>
          </div>
        )}
        </div>
       
        {/* <Select defaultValue="h" onValueChange={(value) => console.log(value)}>
          <SelectTrigger
            className="w-[100px] px-3 text-primary"
          >
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            {timeRanges.map((range) => (
              <SelectItem
                key={range.value}
                value={range.value}
                className="data-[state=checked]:text-primary data-[state=checked]:font-medium"
              >

                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select> */}
      </CardContent>
    </Card>
  );
}