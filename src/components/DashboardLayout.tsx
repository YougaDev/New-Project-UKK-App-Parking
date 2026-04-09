import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { NavLink } from '@/components/NavLink';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard, Users, DollarSign, MapPin, Car, ClipboardList,
  FileText, LogOut, Menu, ParkingCircle, Activity
} from 'lucide-react';
import type { Role } from '@/types';

const menuItems: Record<Role, { title: string; url: string; icon: any }[]> = {
  admin: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Kelola User', url: '/users', icon: Users },
    { title: 'Tarif Parkir', url: '/tarif', icon: DollarSign },
    { title: 'Area Parkir', url: '/area-parkir', icon: MapPin },
    { title: 'Kendaraan', url: '/kendaraan', icon: Car },
    { title: 'Log Aktivitas', url: '/log-aktivitas', icon: Activity },
  ],
  petugas: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Transaksi', url: '/transaksi', icon: ClipboardList },
  ],
  owner: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Laporan', url: '/laporan', icon: FileText },
  ],
};

function AppSidebarContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  if (!user) return null;
  const items = menuItems[user.role] || [];

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="bg-sidebar">
        <div className="p-4 flex items-center gap-3">
          <ParkingCircle className="h-8 w-8 text-sidebar-primary shrink-0" />
          {!collapsed && (
            <div>
              <h2 className="text-base font-bold text-sidebar-primary-foreground">Parkir</h2>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{user.role}</p>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs uppercase tracking-wider">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="text-sidebar-foreground hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4 mr-2 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto p-3">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-destructive"
            onClick={() => { logout(); navigate('/'); }}
          >
            <LogOut className="h-4 w-4 mr-2 shrink-0" />
            {!collapsed && 'Logout'}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebarContent />
        <div className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 flex items-center border-b bg-card px-4 no-print">
            <SidebarTrigger className="mr-3" />
            <div className="flex-1" />
            <span className="text-sm text-muted-foreground">
              Halo, <span className="font-medium text-foreground">{user?.nama_lengkap}</span>
            </span>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
