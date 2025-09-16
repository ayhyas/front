import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Device } from '@/lib/utils/sample-data';
import {
  AlertTriangle,
} from 'lucide-react'

interface DeviceTableProps {
  devices: Device[];
}

export function DeviceTable({ devices }: DeviceTableProps) {
  const navigate = useNavigate();
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Device ID</TableHead>
            <TableHead>Last reading</TableHead>
            <TableHead>Alerts</TableHead>
            <TableHead>Total consumption</TableHead>
            <TableHead>Humidity</TableHead>
            <TableHead>Temperature</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Location</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices && devices.map((device) => (
            <TableRow key={device.device}>
              <TableCell 
              onClick={() => navigate(`/devices/${device.device}`,{
                state: { device }
              })}
                  className="text-primary hover:underline cursor-pointer"
                >
                  #{device.device}
                
              </TableCell>
              <TableCell>
                {format(device.timestamp, 'dd MMM yyyy - HH:mm')}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="bg-[#fec4c1] text-[#ff4336] dark:bg-red-900 dark:text-red-500 w-16 h-6 gap-1 flex justify-between rounded-full">
                  <AlertTriangle className="h-3 w-3" />
                  <span>{(device.alerts && device.alerts.length) || 2}</span>
                </Badge>

              </TableCell>
              <TableCell>{device.avg_power_consumption || device.avg_water_consumption || 0} m³</TableCell>
              <TableCell>
                <Badge variant="outline" 
                // className={`bg-[${device.humidity > 20 ? "#fee0b2" : "#b2d8fe"}] text-[${(device.humidity > 20 ? "#fe9e14" : "#0079ff")}] dark:bg-blue-900 dark:text-blue-100`}
                className={device.avg_humidity > 20 ? "bg-[#fee0b2] text-[#fe9e14] dark:bg-orange-900 dark:text-orange-100 w-16 rounded-full flex justify-center" : "bg-[#b2d8fe] text-[#0079ff]  dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center"}
                >
                  {device.avg_humidity.toFixed(2)}%
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" 
                // className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100"
                className={device.avg_temperature > 20 ? "bg-[#fee0b2] text-[#fe9e14] dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center" : "bg-[#c3eecf] text-[#32c657] dark:bg-blue-900 dark:text-blue-100 w-16 rounded-full flex justify-center"}
                >
                  {device.avg_temperature.toFixed(2)}°C
                </Badge>
              </TableCell>
              <TableCell>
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
              </TableCell>
              <TableCell>{device.longitude} {device.latitude}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}