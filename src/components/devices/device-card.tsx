import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Device } from '@/lib/utils/sample-data';
import { AlertTriangle, Droplet, Droplets, Power, ThermometerSun, Truck } from 'lucide-react';

interface DeviceCardProps {
  device: Device;
}

export function DeviceCard({ device }: DeviceCardProps) {
  return (
    <Link to={`/devices/${device.device}`}>
      <Card className="hover:shadow-lg transition-shadow">
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-medium text-primary">#{device.device}</h3>
              <p className="text-sm text-muted-foreground">
                {format(device.timestamp, 'dd MMM yyyy - HH:mm')}
              </p>
            </div>
            <Badge variant="outline" className="bg-[#fec4c1] text-[#ff4336] dark:bg-red-900 dark:text-red-500 w-16 h-6 gap-1 flex justify-between rounded-full">
              <AlertTriangle className="h-3 w-3" />
              <span>{device.alerts || 2}</span>
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Droplets className="w-4 h-4 text-blue-700 dark:text-blue-100" />
              </div>
              <div>
                {/* <p className="text-sm text-muted-foreground">Humidity</p> */}
                {/* <p className="font-medium">{device.humidity}%</p> */}
                <Badge variant="outline"
                  // className={`bg-[${device.humidity > 20 ? "#fee0b2" : "#b2d8fe"}] text-[${(device.humidity > 20 ? "#fe9e14" : "#0079ff")}] dark:bg-blue-900 dark:text-blue-100`}
                  className={device.avg_humidity > 20 ? "bg-[#fee0b2] text-[#fe9e14] dark:bg-orange-900 dark:text-orange-100 w-16 rounded-full flex justify-center" : "bg-[#b2d8fe] text-[#0079ff]  dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center"}
                >
                  {device.avg_humidity}%
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Droplet className="w-4 h-4 text-blue-700 dark:text-blue-100" />
              </div>
              <div>
                {/* <p className="text-sm text-muted-foreground">Consumption</p> */}
                <p className="font-medium">{device.avg_power_consumption || device.avg_water_consumption} m³</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full ${device.status === 'active'
                ? 'bg-green-100 dark:bg-green-900'
                : 'bg-red-100 dark:bg-red-900'
                } flex items-center justify-center`}>
                <Power className={`w-4 h-4 ${device.status === 'active'
                  ? 'text-green-700 dark:text-green-100'
                  : 'text-red-700 dark:text-red-100'
                  }`} />
              </div>
              <div>
                {/* <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-medium capitalize">{device.status}</p> */}
                 <Badge
                  // variant={device.status === 'active' ? 'default' : 'secondary'}
                  variant={"outline"}
                  className={
                    device.status === 'active'
                      ? 'bg-[#c3eecf] text-[#32c657] dark:bg-green-900 dark:text-green-100 w-16 rounded-full flex justify-center'
                      : 'bg-[#fec4c1] text-[#ff4336] dark:bg-red-900 dark:text-red-100 w-16 rounded-full flex justify-center'
                  }
                >
                  {device.status}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                <ThermometerSun className="w-4 h-4 text-orange-700 dark:text-orange-100" />
              </div>
              <div>
                {/* <p className="text-sm text-muted-foreground">Temperature</p>
                <p className="font-medium">{device.temperature}°C</p> */}
                <Badge variant="outline" 
                // className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100"
                className={device.avg_temperature > 20 ? "bg-[#fee0b2] text-[#fe9e14] dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center" : "bg-[#c3eecf] text-[#32c657] dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center"}
                >
                  {device.avg_temperature}°C
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}