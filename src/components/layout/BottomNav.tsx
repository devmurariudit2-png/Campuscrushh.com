import { Search, Heart, Calendar, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function BottomNav() {
  const navItems = [
    { icon: Search, label: 'Discover', to: '/discover' },
    { icon: Heart, label: 'Matches', to: '/matches' },
    { icon: Calendar, label: 'Events', to: '/events' },
    { icon: User, label: 'Profile', to: '/profile' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-md bg-white rounded-full p-2 border border-muted/10 flex justify-around items-center shadow-bento-lg z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-2 p-3 px-4 rounded-full transition-all",
              isActive ? "bg-crush-pink text-white shadow-lg shadow-crush-pink/20" : "text-muted hover:text-late-night-purple"
            )
          }
        >
          <item.icon size={20} />
          <span className={cn("text-xs font-bold transition-all", isActive ? "block" : "hidden")}>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
