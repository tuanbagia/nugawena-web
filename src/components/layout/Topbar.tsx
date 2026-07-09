import React from 'react';
import { Bell, Search, LogOut } from 'lucide-react';
import { useAuthStore } from '@/lib/auth/authStore';
import { tokenStorage } from '@/lib/auth/tokenStorage';
import { logoutApi } from '@/features/auth/api/authApi';
import { useNavigate } from 'react-router-dom';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const Topbar: React.FC = () => {
  const { user, clearSession } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: logoutApi,
    onSettled: () => {
      // Regardless of success or failure of API, clear local state
      tokenStorage.clearTokens();
      clearSession();
      queryClient.clear();
      navigate('/login', { replace: true });
    }
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="fixed top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white/80 px-4 backdrop-blur-md lg:px-8 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex flex-1 items-center justify-start lg:ml-64">
        <form className="hidden lg:block w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
          <div className="relative group">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <input
              type="text"
              name="search"
              id="topbar-search"
              className="block w-full rounded-full border-0 bg-slate-100/80 py-2 pl-10 pr-4 text-sm text-slate-900 ring-1 ring-inset ring-slate-200 focus:bg-white focus:ring-2 focus:ring-inset focus:ring-emerald-500 transition-all dark:bg-slate-800 dark:text-white dark:ring-slate-700"
              placeholder="Search anything..."
            />
          </div>
        </form>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <Button variant="ghost" size="icon" className="relative rounded-full text-slate-500 hover:bg-slate-100 hover:text-emerald-600 transition-colors dark:text-slate-400 dark:hover:bg-slate-800">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-950"></span>
        </Button>
        
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 rounded-full pl-2 pr-4 hover:bg-slate-100 dark:hover:bg-slate-800">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-400 font-semibold text-sm">
                {user?.displayName ? user.displayName.charAt(0)?.toUpperCase() : 'U'}
              </div>
              <div className="hidden sm:flex flex-col items-start text-left">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-none">{user?.displayName || 'User'}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-none">{user?.roles?.[0] || 'Employee'}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl shadow-soft-lg border-slate-100 dark:border-slate-800">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1 p-1">
                <p className="text-sm font-medium leading-none text-slate-900 dark:text-white">{user?.displayName || 'User'}</p>
                <p className="text-xs leading-none text-slate-500 dark:text-slate-400">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800" />
            <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-slate-50 dark:focus:bg-slate-800">Profile</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-slate-50 dark:focus:bg-slate-800">Settings</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800" />
            <DropdownMenuItem onClick={handleLogout} disabled={logoutMutation.isPending} className="cursor-pointer rounded-lg text-red-600 focus:bg-red-50 focus:text-red-700 dark:text-red-400 dark:focus:bg-red-900/20">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

