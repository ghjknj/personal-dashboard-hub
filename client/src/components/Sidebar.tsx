import { LayoutGrid, BookOpen, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Sidebar Component
 * 
 * Design Philosophy: Modern Minimalism
 * - Clean navigation with clear visual hierarchy
 * - Smooth transitions and hover effects
 * - Responsive design that collapses on mobile
 * - Subtle icons and typography for professional appearance
 */

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutGrid className="w-5 h-5" />,
      active: activeTab === "dashboard",
      onClick: () => {
        onTabChange("dashboard");
        setIsOpen(false);
      }
    },
    {
      id: "knowledge",
      label: "Knowledge Hub",
      icon: <BookOpen className="w-5 h-5" />,
      active: activeTab === "knowledge",
      onClick: () => {
        onTabChange("knowledge");
        setIsOpen(false);
      }
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-5 h-5" />,
      active: activeTab === "settings",
      onClick: () => {
        onTabChange("settings");
        setIsOpen(false);
      }
    }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" />
        ) : (
          <Menu className="w-6 h-6 text-foreground" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-border transition-transform duration-300 ease-in-out transform lg:transform-none ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo Section */}
          <div className="px-6 py-8 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <LayoutGrid className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold font-display text-foreground">
                  Dashboard
                </h1>
                <p className="text-xs text-muted-foreground">Hub</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  item.active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-secondary/50"
                }`}
              >
                <span className={item.active ? "text-primary-foreground" : "text-muted-foreground"}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-4 py-6 border-t border-border space-y-2">
            <p className="text-xs text-muted-foreground px-4 mb-3">
              v1.0.0 • Personal Dashboard
            </p>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
