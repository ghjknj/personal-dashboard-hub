import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Cloud, CheckCircle2, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Dashboard Component
 * 
 * Design Philosophy: Modern Minimalism
 * - Clean card-based layout with ample whitespace
 * - Subtle shadows for depth without visual clutter
 * - Clear information hierarchy with typography
 * - Smooth transitions and micro-interactions
 */

interface DashboardWidget {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  className?: string;
}

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [weather, setWeather] = useState<string>("Loading...");
  const [quote, setQuote] = useState<string>("Every day is a new opportunity to learn and grow.");
  const [taskCount, setTaskCount] = useState<number>(3);

  // Update clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit", 
        second: "2-digit" 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch weather (mock data for now)
  useEffect(() => {
    // In a real app, this would fetch from a weather API
    const weatherOptions = [
      "☀️ Sunny, 24°C",
      "🌤️ Partly Cloudy, 22°C",
      "🌧️ Rainy, 18°C",
      "❄️ Snowy, 5°C"
    ];
    setWeather(weatherOptions[Math.floor(Math.random() * weatherOptions.length)]);
  }, []);

  const widgets: DashboardWidget[] = [
    {
      id: "clock",
      title: "Current Time",
      icon: <Clock className="w-5 h-5 text-primary" />,
      content: (
        <div className="text-center">
          <div className="text-4xl font-bold font-display text-primary mb-2">
            {currentTime || "00:00:00"}
          </div>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </p>
        </div>
      ),
      className: "lg:col-span-2"
    },
    {
      id: "weather",
      title: "Weather",
      icon: <Cloud className="w-5 h-5 text-primary" />,
      content: (
        <div className="text-center">
          <div className="text-3xl mb-2">{weather}</div>
          <p className="text-xs text-muted-foreground">Your Location</p>
        </div>
      ),
      className: "lg:col-span-1"
    },
    {
      id: "tasks",
      title: "Active Tasks",
      icon: <CheckCircle2 className="w-5 h-5 text-accent" />,
      content: (
        <div className="text-center">
          <div className="text-4xl font-bold font-display text-accent mb-2">
            {taskCount}
          </div>
          <p className="text-sm text-muted-foreground">Tasks in progress</p>
        </div>
      ),
      className: "lg:col-span-1"
    },
    {
      id: "quote",
      title: "Daily Inspiration",
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      content: (
        <div className="text-center">
          <p className="text-sm italic text-foreground leading-relaxed">
            "{quote}"
          </p>
        </div>
      ),
      className: "lg:col-span-2"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-display text-foreground mb-2">
          Welcome Back
        </h1>
        <p className="text-muted-foreground">
          Here's your personal dashboard overview
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {widgets.map((widget) => (
          <Card 
            key={widget.id} 
            className={`hover:shadow-lg transition-all duration-300 ${widget.className || ""}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{widget.title}</CardTitle>
              {widget.icon}
            </CardHeader>
            <CardContent>
              {widget.content}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Productivity Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display text-primary">85%</div>
            <p className="text-xs text-muted-foreground mt-1">↑ 5% from last week</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Knowledge Base</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display text-primary">24</div>
            <p className="text-xs text-muted-foreground mt-1">Notes & Articles</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display text-accent">7</div>
            <p className="text-xs text-muted-foreground mt-1">Days in a row</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
