import { Gauge, ThermometerSun } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { ChartCard } from '@/components/dashboard/chart-card';
import {
  sampleDevices,
  // waterConsumptionData,
  batteryHealthData,
  alertsData
} from '@/lib/utils/sample-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DeviceTable } from '@/components/devices/device-table';
// import { subDays } from 'date-fns';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getDevices } from '@/hooks/actions';
import LoadingScreen from '@/components/loading';

// const waterData = Array.from({ length: 24 }, (_, i) => ({
//   hour: i,
//   consumption: Math.random() * 30000 + 15000,
// }));
export function DashboardPage() {
  const [waterConsumptionData, setWaterConsumptionData] = useState<any[]>([]);
  const [averageWaterConsumption, setAverageWaterConsumption] = useState(0);
  // const [batteryHealthData, setBatteryHealthData] = useState<any[]>([]);
  // const [averageBatteryHealth, setAverageBatteryHealth] = useState(0);
  const [temperatureData, setTemperatureData] = useState<any[]>([]);
  const [averageTemperature, setAverageTemperature] = useState(0);
  const [humidityData, setHumidityData] = useState<any[]>([]);
  const [averageHumidity, setAverageHumidity] = useState(0);
  const [activeDevices, setActiveDevices] = useState<any[]>([]);
  const [inactiveDevices, setInactiveDevices] = useState<any[]>([]);
  const [devices, setDevices] = useState<any[]>([]);
  const [alertsData, setAlertsData] = useState<any[]>([]);
  const [averageAllerts, setAverageAllerts] = useState(0);
  const average = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const formatDeviceData = (devices) => {
    // Group by device ID
    const groupedDevices = devices.reduce((acc, device) => {
      if (!acc[device.device]) {
        acc[device.device] = {
          device: device.device,
          data: [],
          power_values: [],
          water_values: [],
          humidity_values: [],
          temp_values: [],
          latitude: device.latitude,
          longitude: device.longitude,
          status: device.status,
          alerts: [], // Add alerts array
          timestamp: device.timestamp
        };
      }

      acc[device.device].data.push(device);
      acc[device.device].power_values.push(device.power_consumption || 0);
      acc[device.device].water_values.push(device.water_consumption || 0);
      acc[device.device].humidity_values.push(device.humidity || 0);
      acc[device.device].temp_values.push(device.temperature || 0);
      if (device.alert) {
        acc[device.device].alerts.push(device.alert);
      }
      return acc;
    }, {});

    // Calculate averages and format final structure
    return Object.values(groupedDevices).map(device => ({
      device: device.device,
      avg_power_consumption: average(device.power_values),
      avg_water_consumption: average(device.water_values),
      avg_humidity: average(device.humidity_values),
      avg_temperature: average(device.temp_values),
      status: device.status,
      latitude: device.latitude,
      longitude: device.longitude,
      timestamp: device.timestamp,
      alerts: device.alerts,
      data: device.data
    }));
  };

  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await getDevices();
      if (response) {

        // setWaterConsumptionData(response.map((device) => ({
        //   timestamp: device.timestamp,
        //   value: device.water_consumption || device.power_consumption || 0,
        // })));
        // setAverageWaterConsumption(
        //   response.reduce((acc, d) => acc + (d.water_consumption || d.power_consumption || 0), 0) /
        //   response.length
        // );

        // setBatteryHealthresponse(response.map((device) => ({
        //   timestamp: device.timestamp,
        //   value: device.battery_health || 0,
        // })));
        // setAverageBatteryHealth(
        //   response.reduce((acc, d) => acc + (d.battery_health || 0), 0) /
        //   response.length
        // );
        // setTemperatureData(response.map((device) => ({
        //   timestamp: device.timestamp,
        //   value: device.temperature || 0,
        // })));
        // setAverageTemperature(
        //   response.reduce((acc, d) => acc + (d.temperature || 0), 0) /
        //   response.length
        // );
        // setHumidityData(response.map((device) => ({
        //   timestamp: device.timestamp,
        //   value: device.humidity || 0,
        // })));
        // setAverageHumidity(
        //   response.reduce((acc, d) => acc + (d.humidity || 0), 0) /
        //   response.length
        // );

        // Use in your map
        setDevices(formatDeviceData(response));

      }
    }
    fetchData();

  }, []);
  useEffect(() => {
    if (devices) {
      setData(devices.sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10));
      setActiveDevices(devices.filter((d) => d.status === 'active'));
      setInactiveDevices(devices.filter((d) => d.status === 'inactive'));
      setAlertsData(devices.map((device) => ({
        timestamp: device.timestamp,
        value: (device.alerts && device.alerts.length) || 0,
      })));
      setAverageAllerts(
        devices.reduce((acc, d) => acc + (d.alerts && d.alerts.length || 0), 0) /
        devices.length
      );
      setWaterConsumptionData(devices.map((device) => ({
        timestamp: device.timestamp,
        value: device.avg_water_consumption || device.avg_power_consumption || 0,
      })));
      setAverageWaterConsumption(
        devices.reduce((acc, d) => acc + (d.avg_water_consumption || d.avg_power_consumption || 0), 0) /
        devices.length
      );
      setTemperatureData(devices.map((device) => ({
        timestamp: device.timestamp,
        value: device.avg_temperature || 0,
      })));
      setAverageTemperature(
        devices.reduce((acc, d) => acc + (d.avg_temperature || 0), 0) /
        devices.length
      );
      setHumidityData(devices.map((device) => ({
        timestamp: device.timestamp,
        value: device.avg_humidity || 0,
      })));
      setAverageHumidity(
        devices.reduce((acc, d) => acc + (d.avg_humidity || 0), 0) /
        devices.length
      );
    }
  }, [devices]);

  if (!(data.length > 0) || !(devices.length > 0) ) {
    return <LoadingScreen />
    // ( <div className="space-y-8">
    //   <h1 className="text-3xl font-bold">Dashboard</h1>
    // </div> );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ChartCard
            title="Water Consumption"
            // value='65 789 m³'
            value={averageWaterConsumption.toFixed(2) + ' m³'}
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
            // value='12'
            // data={Array.from({ length: 24 }, (_, i) => ({
            //   timestamp: new Date(Date.now() - i * 3600000).toISOString(),
            //   value: Math.floor(Math.random() * 5)
            // }))}
            value={averageAllerts.toFixed(1)}
            data={alertsData}
            valueFormatter={(value) => `${value}`}
            color="#ef4444"
            chartType='bar'
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid gap-4 md:grid-row-2 lg:grid-row-4">
            <StatCard
              title="Active Devices"
              value={activeDevices.length}
              icon={<Gauge className="h-4 w-4 text-muted-foreground" />}
              trend={{
                value: 12,
                label: 'from last month',
                direction: 'up',
              }}
            />
            <StatCard
              title="Inactive Devices"
              value={inactiveDevices.length}
              icon={<Gauge className="h-4 w-4 text-muted-foreground" />}
              trend={{
                value: 8,
                label: 'from last month',
                direction: 'down',
              }}
            />
            <StatCard
              title="Average Temperature"
              value={`${averageTemperature.toFixed(1)}°C`}
              icon={<ThermometerSun className="h-4 w-4 text-muted-foreground" />}
            />
            {/* <StatCard
            title="Average Humidity"
            value={`${avgHumidity.toFixed(1)}%`}
            icon={<Droplet className="h-4 w-4 text-muted-foreground" />}
          /> */}
          </div>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <ChartCard
          title="Battery Health Distribution"
          value='65%'
          // value={averageBatteryHealth.toFixed(1) + '%'}
          // data={batteryHealthData}
          data={
            Array.from({ length: 24 }, (_, i) => ({
              timestamp: new Date(Date.now() - i * 3600000).toISOString(),
              value: Math.floor(Math.random() * 100)
            }))
          }
          valueFormatter={(value) => `${value}%`}
          color="hsl(var(--success))"
          chartType='bar'
        />
        <ChartCard
          title="Average Temperature"
          value={`${averageTemperature.toFixed(1)}°C`}
          // value='65°C'
          // data={waterConsumptionData}
          data={temperatureData}
          valueFormatter={(value) => `${value}°C`}
          color="#f59e0b"
          chartType='line'

        />
        <ChartCard
          title="Average Humidity"
          // value='65%'
          // data={waterConsumptionData}
          value={`${averageHumidity.toFixed(1)}%`}
          data={humidityData}
          valueFormatter={(value) => `${value}%`}
          color="hsl(var(--success))"
          chartType='line'
        />

      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Devices preview</CardTitle>
          </CardHeader>
          <CardContent>
            <DeviceTable devices={data} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}