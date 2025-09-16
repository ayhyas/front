import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { format } from 'date-fns';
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

const timeRanges: TimeRange[] = [
  { value: "h", label: "Hours" },
  { value: "d", label: "Days" },
  // { value: "30d", label: "Last 30 days" },
];
interface ChartCardProps {
  title: string;
  data: Array<{ timestamp: Date; value: number }>;
  valueFormatter?: (value: number) => string;
  color?: string;
  chartType: 'line' | 'bar';
  value: string;
}

export function ChartCard({
  title,
  data,
  valueFormatter = (value: number) => value.toString(),
  color = 'var(--primary)',
  chartType,
  value,
}: ChartCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between p-6">
        <CardHeader className="p-0">
          <CardTitle>{title}</CardTitle>
          <div className="text-3xl font-bold">{value}</div>
        </CardHeader>

        {/* {(title.includes('Alerts') || title.includes('Water')) && <Select defaultValue="h" onValueChange={(value) => console.log(value)}>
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
        </Select>} */}
      </div>
      <CardContent>
        <div className={title.includes('Alerts') || title.includes('Water') ? "h-[282px]" : "h-[200px]"}>
          <ResponsiveContainer width="100%" height={"100%"}>
            {chartType === 'line' ? (
              <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="timestamp"
                  tickFormatter={(value) => format(new Date(value), 'HH:mm')}
                  stroke="var(--muted-foreground)"
                  tick={{ fill: `hsl(var(--foreground))` }}
                  fontSize={12}
                  
                />
                <YAxis
                  tickFormatter={valueFormatter}
                  stroke="var(--muted-foreground)"
                  tick={{ fill: `hsl(var(--foreground))` }}
                  fontSize={12}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                              Value
                            </span>
                            <span className="font-bold">
                              {valueFormatter(payload[0].value as number)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={color}
                  strokeWidth={2}
                  dot={false}
                // fillOpacity={1}
                // fill={`url(#color-${title})`}
                />
              </LineChart>
            ) : (
              <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="timestamp"
                  tickFormatter={(value) => format(new Date(value), 'HH:mm')}
                  stroke="var(--muted-foreground)"
                  tick={{ fill: `hsl(var(--foreground))` }}
                  fontSize={12}
                />
                <YAxis
                  tickFormatter={valueFormatter}
                  stroke="var(--muted-foreground)"
                  tick={{ fill: `hsl(var(--foreground))` }}
                  fontSize={12}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                              Value
                            </span>
                            <span className="font-bold">
                              {valueFormatter(payload[0].value as number)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="value" fill={color} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

