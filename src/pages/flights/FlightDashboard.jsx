
import { useEffect, useState } from "react";
import {
  Plane,
  CalendarDays,
  PlaneTakeoff,
  Clock,
  AlertTriangle,
  XCircle,
  RefreshCw,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "lucide-react";

import { getFlightStats } from "../../services/flightService";
import { getFlights } from "../../services/flightService";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    key: "total_flights",
    label: "Total Flights",
    icon: Plane,
    color: "blue",
  },
  {
    key: "scheduled",
    label: "Scheduled",
    icon: CalendarDays,
    color: "indigo",
  },
  {
    key: "in_air",
    label: "In Air",
    icon: PlaneTakeoff,
    color: "cyan",
  },
  {
    key: "delayed",
    label: "Delayed",
    icon: Clock,
    color: "amber",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    icon: XCircle,
    color: "rose",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
  cyan: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  rose: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
};

const STATUS_COLORS = {
  SCHEDULED: "#3B82F6",
  BOARDING: "#6366F1",
  DEPARTED: "#A855F7",
  IN_AIR: "#06B6D4",
  LANDED: "#22C55E",
  DELAYED: "#F59E0B",
  CANCELLED: "#EF4444",
};

const STATUS_NAMES = {
  SCHEDULED: "Scheduled",
  BOARDING: "Boarding",
  DEPARTED: "Departed",
  IN_AIR: "In Air",
  LANDED: "Landed",
  DELAYED: "Delayed",
  CANCELLED: "Cancelled",
};

export default function FlightDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [flights, setFlights] = useState([]);
  const [flightsLoading, setFlightsLoading] = useState(true);
  const navigate = useNavigate();

  const chartData = stats
    ? Object.entries(STATUS_NAMES)
        .map(([key, name]) => ({
            name,
            value: stats[key.toLowerCase()] ?? 0,
            color: STATUS_COLORS[key],
        }))
        .filter((item) => item.value > 0)
    : [];

  const loadStats = async () => {
    try {
      setError("");
      const data = await getFlightStats();
      setStats(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to load flight statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
    loadScheduledFlights();
  }, []);

  const loadScheduledFlights = async () => {
    try {
        setFlightsLoading(true);

        const data = await getFlights({
        status: "SCHEDULED",
        ordering: "scheduled_departure",
        page_size: 5,
        });

        setFlights(data.results || data);
    } catch (error) {
        console.error("Failed to load scheduled flights:", error);
        setFlights([]);
    } finally {
        setFlightsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Flight Operations
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Flight Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor flight activity and operational status.
          </p>
        </div>

        <button
          type="button"
          onClick={loadStats}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.key}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${colorStyles[card.color]}`}>
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                {card.label}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
                {loading ? "—" : stats?.[card.key] ?? 0}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Flight Status Overview</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Distribution of flights by operational status.</p>
        </div>
        {loading ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-500">Loading chart...</div>
        ) : chartData.length === 0 ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-500">No flight data available.</div>
        ) : (
            <ResponsiveContainer width="100%" height={320}>
            <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={105} innerRadius={65} paddingAngle={3}>
                {chartData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" />
            </PieChart>
            </ResponsiveContainer>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800 sm:flex-row sm:items-center">
            <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Scheduled Flights</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Upcoming scheduled flight operations.</p>
            </div>
            <button type="button" onClick={() => navigate("/flights")} className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">View all flights →</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
            <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400 dark:border-slate-800">
                <th className="px-5 py-4">Flight</th>
                <th className="px-5 py-4">Route</th>
                <th className="px-5 py-4">Aircraft</th>
                <th className="px-5 py-4">Departure</th>
                <th className="px-5 py-4">Arrival</th>
                <th className="px-5 py-4">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {flightsLoading ? (
                <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-500">Loading scheduled flights...</td></tr>
                ) : flights.length === 0 ? (
                <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-500">No scheduled flights found.</td></tr>
                ) : (
                flights.map((flight) => (
                    <tr key={flight.id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900 dark:text-white">{flight.flight_number}</td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{flight.origin_airport_code} → {flight.destination_airport_code}</td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{flight.aircraft_registration}</td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{new Date(flight.scheduled_departure).toLocaleString()}</td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{new Date(flight.scheduled_arrival).toLocaleString()}</td>
                    <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{flight.status.replaceAll("_", " ")}</span>
                    </td>
                    </tr>
                ))
                )}
            </tbody>
            </table>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-semibold text-slate-900 dark:text-white">
          Other Flight Statuses
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            ["boarding", "Boarding"],
            ["departed", "Departed"],
            ["landed", "Landed"],
          ].map(([key, label]) => (
            <div key={key} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {loading ? "—" : stats?.[key] ?? 0}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
