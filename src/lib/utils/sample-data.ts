import { addHours, subDays, subHours } from 'date-fns';

export interface Device {
  id: string;
  lastReading: Date;
  alerts: number;
  totalConsumption: number;
  humidity: number;
  temperature: number;
  status: 'active' | 'inactive';
  location: string;
}

export const generateSampleDevices = (count: number): Device[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${Math.random().toString(36).substr(2, 9)}`,
    lastReading: subHours(new Date(), Math.floor(Math.random() * 24)),
    alerts: Math.floor(Math.random() * 40),
    totalConsumption: Math.floor(Math.random() * 100000) / 100,
    humidity: Math.floor(Math.random() * 100),
    temperature: Math.floor(Math.random() * 40),
    status: Math.random() > 0.3 ? 'active' : 'inactive',
    location: 'Long Lat',
  }));
};

export const generateTimeSeriesData = (days: number) => {
  const data = [];
  const now = new Date();
  
  for (let i = days; i >= 0; i--) {
    for (let hour = 0; hour < 24; hour++) {
      data.push({
        timestamp: addHours(subDays(now, i), hour),
        value: Math.floor(Math.random() * 30),
      });
    }
  }
  
  return data;
};

export const sampleDevices = generateSampleDevices(25);
export const waterConsumptionData = generateTimeSeriesData(7);
export const batteryHealthData = generateTimeSeriesData(7);
export const alertsData = generateTimeSeriesData(7);