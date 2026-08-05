// Dashboard.jsx
import React from 'react'
import { useSelector } from "react-redux";
import { Users, UserCheck, UserMinus, CalendarDays } from "lucide-react";
import StatCard from '../../components/dashboard/StatCard'
import RecentVisitors from '../../components/dashboard/RecentVisitors';

function Dashboard() {
  const visitors = useSelector((state) => state.visitor.visitors);

  const total = visitors.length;
  const checkedIn = visitors.filter((v) => v.status === "checked-in").length;
  const checkedOut = visitors.filter((v) => v.status === "checked-out").length;
  const todayCount = visitors.filter(
    (v) => new Date(v.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const dashboardData = [
    { id: 1, title: "Total Visitors", value: total, icon: Users, iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { id: 2, title: "Checked In", value: checkedIn, icon: UserCheck, iconBg: "bg-green-100", iconColor: "text-green-600" },
    { id: 3, title: "Checked Out", value: checkedOut, icon: UserMinus, iconBg: "bg-orange-100", iconColor: "text-orange-600" },
    { id: 4, title: "Today's Visitors", value: todayCount, icon: CalendarDays, iconBg: "bg-red-100", iconColor: "text-red-600" },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardData.map((cardInfo) => (
          <StatCard key={cardInfo.id} {...cardInfo} />
        ))}
      </div>

      <RecentVisitors />
    </div>
  )
}

export default Dashboard