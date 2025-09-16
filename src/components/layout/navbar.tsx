import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@/hooks/use-theme';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Bell,
  ChevronDown,
  CircuitBoard,
  LayoutGrid,
  LogOut,
  Moon,
  Settings,
  Sun,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getDevices, logout, setProfile, getProfile } from '@/hooks/actions';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { listenToMessages, subscribeToNotifications } from '@/hooks/firebase.conf';
// import { getMessaging } from 'firebase/messaging';
import { getMessaging, onMessage } from "firebase/messaging";



export function Navbar(
  { onLogOut }: { onLogOut: () => void }
) {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [hasNotifications] = useState(true);
  const location = useLocation();
  const username = localStorage.getItem('user');
  const [notifications] = useState([
    { id: 1, title: "Energy Usage Alert", message: "Unusual energy consumption detected", time: "2m ago" },
    { id: 2, title: "Device Status", message: "Smart Meter SM-001 is offline", time: "5m ago" },
    { id: 3, title: "System Update", message: "New firmware update available", time: "10m ago" },
    { id: 4, title: "Usage Report", message: "Weekly usage report is ready", time: "15m ago" },
    { id: 5, title: "Battery Alert", message: "Device battery level low", time: "30m ago" },
    { id: 6, title: "Maintenance", message: "Scheduled maintenance tomorrow", time: "1h ago" },
    { id: 7, title: "Peak Hours", message: "Approaching peak usage hours", time: "2h ago" },
    { id: 8, title: "Cost Alert", message: "Monthly budget threshold reached", time: "3h ago" },
  ]);

  // Add this state near your other useState declarations
  const [maxNotifications, setMaxNotifications] = useState(8);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  interface INotification {
    id: number;
    title: string;
    message: string;
    time: string;
  }

  const [notification, setNotification] = useState<INotification[]>([]);
  const fetchData = async () => {
    const response = await getDevices();
    if (response) {
      setNotification(notifications);
      //setNotification(response
      //  .filter((device) => device.alert)
      //  .sort((a, b) => new Date(b.alert.created_at).getTime() - new Date(a.alert.created_at).getTime())
      //  .slice(0, 6)
      //  .map((device) => ({
      //    id: Date.now() + Math.random(), // Generate unique id
      //    title: device.alert.title,
      //    message: device.alert.body,
      //    time: device.alert.created_at
      //  })));
      // setData(formatDeviceData(response));
    }

  }
  const fetchProfile = async () => {
    const response = await getProfile();
    if (response) {
      setThreshold(response);
    }
  }
  const [Threshold, setThreshold] = useState<any>();
  useEffect(() => {
    // console.log(notification);

    fetchProfile();
    fetchData();
  }, []);

  useEffect(() => {
    const initializeNotifications = async () => {
      // Subscribe to notifications and get token
      const token = await subscribeToNotifications();

      if (token) {
        // Listen for messages
        listenToMessages((payload) => {
          // Update your notifications state here if needed

          fetchData();

          toast.success(
            "New Alert Received"
            , {
              duration: 5000,
              position: 'top-center',
            });
          // if (payload.notification) {
          //   setNotification(prev => [{
          //     id: Date.now(),
          //     title: payload.notification.title,
          //     message: payload.notification.body,
          //     time: 'Just now'
          //   }, ...prev]);
          // }
        });
      }
    };

    initializeNotifications();
  }, []);

  return (
    <nav className="h-30 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container h-full flex items-center justify-between">
        <div style={{
          height: "50%",
          // padding: '20px 0',
          // paddingBottom: window.innerWidth >= 768 ? '0' : '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '10px',
        }}
          className='pt-5 pb-5 md:pt-5 md:pb-0'
        >
          <Link to="/" className="text-primary font-bold text-2xl">
            Smart Meter
          </Link>
          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/dashboard" className={cn('nav-link', location.pathname === '/dashboard' && 'active')}>
              <LayoutGrid className="nav-link-icon" />
              Dashboard
            </Link>
            <Link to="/devices" className={cn('nav-link', location.pathname === '/devices' && 'active')}>
              <CircuitBoard className="nav-link-icon" />
              IoT Devices
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">

          {/* <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => {
              // Handle notifications
            }}
          >
            <Bell className="h-5 w-5" />
            {hasNotifications && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            )}
          </Button>  */}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Bell className="h-5 w-5" />
                {notification.length > 0 &&
                  new Date(notification[0].time).getTime() > Date.now() - 1000 * 60 * 2 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
                  )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex justify-between items-center">
                Notifications
                <span className="text-xs text-muted-foreground">{notification.length || 0} new</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-[400px] overflow-y-auto">
                {notification.map((notification) => (
                  <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 p-4">
                    <div className="flex justify-between items-center w-full">
                      <span className="font-medium">{notification.title}</span>
                      <span className="text-xs text-muted-foreground">{
                        //(() => {
                        //  const date = new Date(notification.time);
                        //  const now = new Date();
                        //  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
                        //
                        //  if (diffDays === 0) {
                        //  return `Today, ${date.toLocaleString('en-US', {
                        //    hour: 'numeric',
                        //    minute: '2-digit',
                        //    hour12: false
                        //  })}`;
                        //  } else if (diffDays === 1) {
                        //  return `Yesterday, ${date.toLocaleString('en-US', {
                        //    hour: 'numeric',
                        //    minute: '2-digit',
                        //    hour12: false
                        //  })}`;
                        //  } else {
                        //  return date.toLocaleString('en-US', {
                        //    day: '2-digit',
                        //    month: 'long',
                        //    hour: 'numeric',
                        //    minute: '2-digit',
                        //    hour12: false
                        //  });
                        //  }
                        //})()
                        //
                        notification.time
                      }</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator />
              {/* <DropdownMenuItem className="text-primary">
                <Settings className="mr-2 h-4 w-4" />
                Notification Settings
              </DropdownMenuItem> */}

              <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
                <DropdownMenuLabel
                  className="flex text-primary cursor-pointer"
                  onClick={() => setIsSettingsOpen(true)}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Threshold Settings
                </DropdownMenuLabel>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Threshold Settings</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="notifications" className="col-span-2">
                        Threshold of water consumption
                      </Label>
                      <Input
                        id="notifications"
                        type="number"
                        value={Threshold}
                        onChange={(e) => setThreshold(Number(e.target.value))}
                        className="col-span-2"
                        min={1}
                      // max={20}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={async () => {
                      await setProfile(Threshold);
                      // Save settings
                      setIsSettingsOpen(false);
                      toast.success('Settings saved successfully');
                    }}>
                      Save changes
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-2 md:px-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium">{username}</p>
                    <p className="text-xs text-muted-foreground">Admin</p>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              {/* Mobile-only navigation */}
              <div className="md:hidden">
                <DropdownMenuSeparator />
                <Link to="/dashboard"
                  style={{
                    color: location.pathname === '/dashboard' ? '#0062FF' : 'var(--muted-foreground)',
                  }}
                >
                  <DropdownMenuItem>
                    <LayoutGrid className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>
                </Link>
                <Link to="/devices"
                  style={{
                    color: location.pathname === '/devices' ? '#0062FF' : 'var(--muted-foreground)',
                  }}
                >
                  <DropdownMenuItem>
                    <CircuitBoard className="mr-2 h-4 w-4" />
                    IoT Devices
                  </DropdownMenuItem>
                </Link>
              </div>
              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={async () => {
                  onLogOut();
                  await logout();
                  // navigate('/signin');
                  toast.success('Logged out successfully');
                }}
                className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>

            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
