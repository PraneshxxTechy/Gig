import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '@/contexts/ContentContext';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { BookOpen, ChevronRight, Home, Shield, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AppSidebar() {
  const { modules, subModules } = useContent();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const sortedModules = [...modules].sort((a, b) => a.order - b.order);

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-display text-lg font-bold text-sidebar-foreground"
        >
          <BookOpen className="h-5 w-5 text-primary" />
          DataScience Hub
        </button>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === '/'}
                >
                  <button onClick={() => navigate('/')} className="flex items-center gap-2">
                    <Home className="h-4 w-4" />
                    <span>Home</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
            Modules
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {sortedModules.map(mod => {
              const modSubs = subModules
                .filter(sm => sm.moduleId === mod.id)
                .sort((a, b) => a.order - b.order);
              const isModuleActive = location.pathname === `/module/${mod.id}`;

              return (
                <Collapsible key={mod.id} defaultOpen={isModuleActive}>
                  <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors group">
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-90" />
                    <span
                      className="flex-1 text-left cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/module/${mod.id}`);
                      }}
                    >
                      {mod.title}
                    </span>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenu className="pl-6 mt-1">
                      {modSubs.map(sub => (
                        <SidebarMenuItem key={sub.id}>
                          <SidebarMenuButton
                            asChild
                            size="sm"
                            className="text-muted-foreground hover:text-sidebar-foreground"
                          >
                            <button
                              onClick={() => navigate(`/module/${mod.id}`)}
                              className="text-left text-xs"
                            >
                              {sub.title}
                            </button>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </CollapsibleContent>
                </Collapsible>
              );
            })}
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
              Admin
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname.startsWith('/admin')}
                  >
                    <button onClick={() => navigate('/admin')} className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <span>Dashboard</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        {user && (
          <div className="space-y-2">
            <button
              onClick={() => navigate('/profile')}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            >
              <User className="h-4 w-4" />
              <span className="truncate">{user.name}</span>
            </button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-muted-foreground"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </Button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
