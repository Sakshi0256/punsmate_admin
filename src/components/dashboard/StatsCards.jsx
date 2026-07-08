import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleX,
} from "lucide-react";

const cards = [
  {
    key: "totalAppointments",
    title: "Total",
    icon: CalendarDays,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    key: "pendingAppointments",
    title: "Pending",
    icon: Clock3,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    key: "completedAppointments",
    title: "Completed",
    icon: CheckCircle2,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    key: "rejectedAppointments",
    title: "Rejected",
    icon: CircleX,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
];

const StatsCards = ({ stats }) => {
  return (
    <div className="grid grid-cols-4 gap-6">
      {cards.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.key}
            className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#D62828] transition"
          >
            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-400 text-sm">
                  {item.title}
                </p>

                <h2 className="text-white text-4xl font-bold mt-3">
                  {stats[item.key] || 0}
                </h2>

              </div>

              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.bg}`}
              >
                <Icon
                  size={28}
                  className={item.color}
                />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;