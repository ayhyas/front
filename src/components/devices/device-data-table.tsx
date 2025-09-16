import { useState, useEffect } from 'react';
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
import { AlertTriangle, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DeviceDataTableProps {
  data: any[];
}

export function DeviceDataTable({ data }: DeviceDataTableProps) {
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Filter states
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [temperatureFilter, setTemperatureFilter] = useState('');
  const [humidityFilter, setHumidityFilter] = useState('');
  
  // Sorting states
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc'); // desc = newest first
  
  // Filtered and paginated data
  const [filteredData, setFilteredData] = useState(data);
  const [paginatedData, setPaginatedData] = useState<any[]>([]);
  
  // Total pages
  const [totalPages, setTotalPages] = useState(1);
  
  // Apply filters and sorting
  useEffect(() => {
    let filtered = data.filter(item => {
      // Status filter
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }
      
      // Date filter
      if (dateFilter && !format(new Date(item.timestamp), 'yyyy-MM-dd').includes(dateFilter)) {
        return false;
      }
      
      // Temperature filter
      if (temperatureFilter && item.temperature !== parseFloat(temperatureFilter)) {
        return false;
      }
      
      // Humidity filter
      if (humidityFilter && item.humidity !== parseFloat(humidityFilter)) {
        return false;
      }
      
      return true;
    });
    
    // Sort by timestamp
    filtered = [...filtered].sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime();
      const dateB = new Date(b.timestamp).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });
    
    setFilteredData(filtered);
    setTotalPages(Math.ceil(filtered.length / itemsPerPage));
    setCurrentPage(1); // Reset to first page when filters or sort changes
  }, [data, statusFilter, dateFilter, temperatureFilter, humidityFilter, itemsPerPage, sortOrder]);
  
  // Update paginated data when filters or page changes
  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedData(filteredData.slice(startIndex, endIndex));
  }, [filteredData, currentPage, itemsPerPage]);
  
  // Reset filters
  const handleResetFilters = () => {
    setStatusFilter('all');
    setDateFilter('');
    setTemperatureFilter('');
    setHumidityFilter('');
  };
  
  // Toggle sort order
  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Device Readings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Filter controls */}
          <div className="flex flex-wrap gap-2 items-center">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            
            <Input 
              placeholder="Date (YYYY-MM-DD)" 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)}
              className="max-w-[180px]"
            />
            
            <Input
              placeholder="Temperature" 
              type="number"
              value={temperatureFilter} 
              onChange={(e) => setTemperatureFilter(e.target.value)}
              className="max-w-[120px]"
            />
            
            <Input
              placeholder="Humidity" 
              type="number"
              value={humidityFilter} 
              onChange={(e) => setHumidityFilter(e.target.value)}
              className="max-w-[120px]"
            />
            
            <Button variant="outline" onClick={handleResetFilters}>
              Reset Filters
            </Button>
            
            <Button 
              variant="outline" 
              onClick={toggleSortOrder}
              className="ml-auto flex items-center gap-2"
            >
              <ArrowUpDown className="h-4 w-4" />
              {!(sortOrder === 'desc') ? 'Newest First' : 'Oldest First'}
            </Button>
            
            <div className="text-sm text-muted-foreground">
              Showing {Math.min(filteredData.length, 1 + (currentPage - 1) * itemsPerPage)}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} readings
            </div>
          </div>
          
          {/* Data table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  {/* <TableHead className="cursor-pointer" onClick={toggleSortOrder}>
                    <div className="flex items-center gap-1">
                      Timestamp
                      <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </TableHead> */}
                    <TableHead>Timestamp</TableHead>
                  <TableHead>Power Consumption</TableHead>
                  <TableHead>Water Meter</TableHead>
                  <TableHead>Water Consumption</TableHead>
                  <TableHead>Temperature</TableHead>
                  <TableHead>Humidity</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((item) => (
                  <TableRow key={item.data_id}>
                    <TableCell>#{item.data_id}</TableCell>
                    <TableCell>{format(new Date(item.timestamp), 'd MMM yyyy, HH:mm:ss')}</TableCell>
                    <TableCell>{item.power_consumption || '-'}  m³</TableCell>
                    <TableCell>{item.watermeter_value?.toFixed(2) || '-'}</TableCell>
                    <TableCell>{item.water_consumption || '-'} m³</TableCell>
                    <TableCell>
                      <Badge variant="outline" 
                        className={item.temperature > 25 ? "bg-[#fee0b2] text-[#fe9e14]" : "bg-[#c3eecf] text-[#32c657]"}
                      >
                        {item.temperature}°C
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" 
                        className={item.humidity > 50 ? "bg-[#b2d8fe] text-[#0079ff]" : "bg-[#fee0b2] text-[#fe9e14]"}
                      >
                        {item.humidity}%
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" 
                        className={
                          item.status === 'active'
                            ? 'bg-[#c3eecf] text-[#32c657] dark:bg-green-900 dark:text-green-100'
                            : 'bg-[#fec4c1] text-[#ff4336] dark:bg-red-900 dark:text-red-100'
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Pagination controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Select value={itemsPerPage.toString()} onValueChange={(v) => setItemsPerPage(parseInt(v))}>
                <SelectTrigger className="w-[80px]">
                  <SelectValue placeholder="10" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">Items per page</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
              >
                {'<<'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                {'<'}
              </Button>
              
              <span className="mx-4 text-sm">
                Page {currentPage} of {totalPages}
              </span>
              
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                {'>'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
              >
                {'>>'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}