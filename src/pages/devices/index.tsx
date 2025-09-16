import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { DeviceTable } from '@/components/devices/device-table';
import { DeviceCard } from '@/components/devices/device-card';
import { Pagination } from '@/components/ui/pagination';
import { sampleDevices } from '@/lib/utils/sample-data';
import {
  LayoutGrid,
  LayoutList,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { getDevices } from '@/hooks/actions';
import LoadingScreen from '@/components/loading';

type ViewMode = 'list' | 'grid';
type SortOrder = 'asc' | 'desc';


export function DevicesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [paginatedDevices, setPaginatedDevices] = useState<any[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [filteredDevices, setfilteredDevices] = useState<any[]>([]);
  const ITEMS_PER_PAGE = 12;
  const handleFiltersChange = () => {
    setCurrentPage(1);
  };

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
      // console.log(response);
      if (response) {
        // setData(response);
        // console.log(response);
        setData(formatDeviceData(response));
        // console.log(formatDeviceData(response));


      }
    }
    fetchData();

  }, []);

  useEffect(() => {
    if (data) {
      setfilteredDevices (data
        .filter((device) => {
          const matchesSearch = String(device.device).toLowerCase().includes(searchQuery.toLowerCase());
          const matchesStatus = statusFilter === 'all' || device.status === statusFilter;
          return matchesSearch && matchesStatus;
        })
        .sort((a, b) => {
          if (sortOrder === 'asc') {
            return String(a.device).localeCompare(String(b.device));
          }
          return String(b.device).localeCompare(String(a.device));
        }) )

      
      setTotalPages (Math.ceil(filteredDevices.length / ITEMS_PER_PAGE));
      setStartIndex ((currentPage - 1) * ITEMS_PER_PAGE);
      setPaginatedDevices(filteredDevices.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
      ));

    }
  }, [data , filteredDevices]);

  if (!(paginatedDevices.length > 0) || !(filteredDevices.length > 0) || !(data.length > 0)) {
    return <LoadingScreen />;
  }
  
  return (
    <div className="space-y-6 bg-card rounded-lg p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">IoT Devices</h1>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <LayoutList className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search devices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOrder} onValueChange={(value: SortOrder) => setSortOrder(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort order" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asc">A-Z</SelectItem>
              <SelectItem value="desc">Z-A</SelectItem>
            </SelectContent>
          </Select>
          {/* <Button variant="outline" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button> */}
        </div>
      </div>

      {viewMode === 'list' ? (
        <DeviceTable devices={paginatedDevices} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginatedDevices.map((device) => (
            <DeviceCard key={device.device} device={device} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      <div className="text-sm text-muted-foreground text-center">
        Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, filteredDevices.length)} of {filteredDevices.length} devices
      </div>

    </div>
  );
}