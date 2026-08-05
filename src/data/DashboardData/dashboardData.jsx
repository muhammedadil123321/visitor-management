import {
  Users,
  UserCheck,
  UserMinus,
  CalendarDays,
} from "lucide-react";

export const dashboardData = [
  {
    id: 1,
    title: "Total Visitors",
    value: 1284,
    icon: Users,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
   
  },
  {
    id: 2,
    title: "Checked In",
    value: 42,
    icon: UserCheck,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  
  },
  {
    id: 3,
    title: "Checked Out",
    value: 1242,
    icon: UserMinus,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
   
  },
  {
    id: 4,
    title: "Today's Visitors",
    value: 35,
    icon: CalendarDays,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
   
  },
];