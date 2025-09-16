import { useParams, Link, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChartCard } from '@/components/dashboard/chart-card';
import { sampleDevices, waterConsumptionData, batteryHealthData } from '@/lib/utils/sample-data';
import { motion } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DeviceTable } from '@/components/devices/device-table';
import { DeviceDataTable } from '@/components/devices/device-data-table';



// Add this type and data
type TimeRange = {
  value: string;
  label: string;
};
export function DeviceDetailsPage() {
  const location = useLocation();
  const device = location.state.device;
  const [waterConsumptionData, setWaterConsumptionData] = useState<any[]>(device.data.map((d) =>
    ({ timestamp: d.timestamp, value: d.water_consumption || 0 })));
  const [batteryHealthData, setBatteryHealthData] = useState<any[]>(
    device.data.map((d) => ({ timestamp: d.timestamp, value: d.battery_health || 0 }))
  );
  // const [temperatureData, setTemperatureData] = useState<any[]>(
  //   device.data.map((d) => ({ timestamp: d.timestamp, value: d.temperature || 0 }))
  // );
  // const [humidityData, setHumidityData] = useState<any[]>(
  //   device.data.map((d) => ({ timestamp: d.timestamp, value: d.humidity || 0 }))
  // );
  // const [activeDevices, setActiveDevices] = useState<any[]>(
  //    device.data.filter((d) => d.status === 'active')
  // );
  // const [inactiveDevices, setInactiveDevices] = useState<any[]>(
  //    device.data.filter((d) => d.status === 'inactive')
  // );
  // const [devices, setDevices] = useState<any[]>([]);
  // const { id } = useParams();
  // const device = sampleDevices.find((d) => d.id === id);
  const timeRanges: TimeRange[] = [
    { value: "h", label: "Hours" },
    { value: "d", label: "Days" },
    // { value: "30d", label: "Last 30 days" },
  ];
  if (!device) {
    return <div>Device not found</div>;
  }
  // console.log(device);
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/devices">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">#{device.device}</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ChartCard
            title="Water Consumption"
            value={device.avg_water_consumption.toFixed(2) + ' m³'}
            data={waterConsumptionData}
            valueFormatter={(value) => `${value} m³`}
            color="hsl(var(--primary))"
            chartType='line'
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ChartCard
            title="Alerts"
            value='12'
            data={Array.from({ length: 24 }, (_, i) => ({
              timestamp: new Date(Date.now() - i * 3600000).toISOString(),
              value: Math.floor(Math.random() * 5)
            }))}
            valueFormatter={(value) => value.toString()}
            color="hsl(var(--destructive))"
            chartType='bar'
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid gap-7 md:grid-row">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold mb-2">Average Temperature</h3>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">{device.avg_temperature.toFixed(2)}°C</div>
                <div className="text-sm text-muted-foreground">Last 24h</div>
              </div>

            </div>

            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold mb-2">Average Humidity</h3>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">{device.avg_humidity.toFixed(2)}%</div>
                <div className="text-sm text-muted-foreground">Last 24h</div>
              </div>
            </div>

            <div className="rounded-lg border bg-card p-6 flex justify-between">
              <div>
                <h3 className="font-semibold mb-2">Average Daily Usage</h3>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-bold">{device.avg_water_consumption.toFixed(2) || avg_power_consumption.toFixed(2) || 0} m³</div>
                  <div className="text-sm text-muted-foreground">Last 24h</div>
                </div>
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
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid gap-4 md:grid-cols-2">
        <ChartCard
          title="Battery Percentage"
          value='30 %'
          data={
            Array.from({ length: 24 }, (_, i) => ({
              timestamp: new Date(Date.now() - i * 3600000).toISOString(),
              value: Math.floor(Math.random() * 100)
            }))
          }
          // data={batteryHealthData}
          valueFormatter={(value) => `${value}%`}
          color="hsl(var(--success))"
          chartType='line'
        />
        {/* <ChartCard
          title="Alerts"
          data={waterConsumptionData}
          valueFormatter={(value) => value.toString()}
          color="hsl(var(--destructive))"
        /> */}
      </motion.div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Data Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <DeviceDataTable data={device.data} />
            </CardContent>
          </Card>
        </motion.div>
      </div>

    </div>
  );
}