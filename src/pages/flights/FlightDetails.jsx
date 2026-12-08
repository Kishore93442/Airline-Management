
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plane,
  MapPin,
  CalendarDays,
  Clock,
  RefreshCw,
} from "lucide-react";
import { getFlightStatusHistory } from "../../services/flightService";
import { getFlightById } from "../../services/flightService";

const STATUS_STYLES = {
  SCHEDULED: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  BOARDING: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  DEPARTED: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  IN_AIR: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  LANDED: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  DELAYED: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  CANCELLED: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

function formatDate(value) {
  if (!value) return "Not recorded";

  return new Date(value).toLocaleString();
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
        {value || "—"}
      </p>
    </div>
  );
}


const TIMELINE_STEPS = [
  { status: "SCHEDULED", label: "Scheduled" },
  { status: "BOARDING", label: "Boarding" },
  { status: "DEPARTED", label: "Departed" },
  { status: "IN_AIR", label: "In Air" },
  { status: "LANDED", label: "Landed" },
];

function FlightHistoryTimeline({ history, loading }) {
  const formatStatus = (status) =>
    status ? status.replaceAll("_", " ") : "Initial";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
        Flight Operational Timeline
      </h2>

      {loading ? (
        <p className="text-sm text-slate-500">
          Loading flight timeline...
        </p>
      ) : history.length === 0 ? (
        <p className="text-sm text-slate-500">
          No flight status history available.
        </p>
      ) : (
        <div className="space-y-5">
          {history.map((item, index) => (
            <div key={item.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  ✓
                </div>

                {index !== history.length - 1 && (
                  <div className="mt-1 h-10 w-0.5 bg-blue-200 dark:bg-blue-900" />
                )}
              </div>

              <div className="flex-1 pb-3">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {formatStatus(item.previous_status)}
                  {" → "}
                  {formatStatus(item.new_status)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {new Date(item.changed_at).toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Updated by: {item.changed_by_name || "Unknown"}
                </p>

                {item.remarks && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.remarks}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FlightDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusHistory, setStatusHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  const loadFlight = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFlightById(id);
      setFlight(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to load flight details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadStatusHistory = async () => {
        try {
        setHistoryLoading(true);
        const data = await getFlightStatusHistory(id);
        setStatusHistory(data);
        } catch (error) {
        console.error("Failed to load flight status history:", error);
        } finally {
        setHistoryLoading(false);
        }
    };

    if (id) {
        loadStatusHistory();
    }
  }, [id]);

  useEffect(() => {
    loadFlight();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center text-slate-500">
        <RefreshCw className="mr-2 animate-spin" size={20} />
        Loading flight details...
      </div>
    );
  }

  if (error || !flight) {
    return (
      <div className="rounded-xl bg-rose-50 p-5 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
        {error || "Flight not found."}
        <button
          onClick={loadFlight}
          className="ml-3 font-semibold underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <button
        onClick={() => navigate("/flights")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300"
      >
        <ArrowLeft size={17} />
        Back to Flights
      </button>

      {/* Flight Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Flight Details
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {flight.flight_number}
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Route: {flight.route_code}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${STATUS_STYLES[flight.status] || ""}`}
          >
            {flight.status.replaceAll("_", " ")}
          </span>
        </div>

        {/* Route */}
        <div className="mt-8 grid gap-6 sm:grid-cols-3 sm:items-center">
          <div>
            <MapPin className="mb-2 text-blue-600" size={20} />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {flight.origin_airport_code}
            </h2>
            <p className="text-sm text-slate-500">
              {flight.origin_airport_name}
            </p>
          </div>

          <div className="flex items-center gap-3 text-blue-600">
            <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700" />
            <Plane size={25} />
            <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700" />
          </div>

          <div>
            <MapPin className="mb-2 text-emerald-600" size={20} />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {flight.destination_airport_code}
            </h2>
            <p className="text-sm text-slate-500">
              {flight.destination_airport_name}
            </p>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-5 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <CalendarDays size={19} />
          Flight Schedule
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <DetailItem
            label="Scheduled Departure"
            value={formatDate(flight.scheduled_departure)}
          />
          <DetailItem
            label="Scheduled Arrival"
            value={formatDate(flight.scheduled_arrival)}
          />
          <DetailItem
            label="Actual Departure"
            value={formatDate(flight.actual_departure)}
          />
          <DetailItem
            label="Actual Arrival"
            value={formatDate(flight.actual_arrival)}
          />
        </div>
      </div>

      <FlightHistoryTimeline history={statusHistory} loading={historyLoading} />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
            Flight Status History
        </h2>

        {historyLoading ? (
            <p className="text-sm text-slate-500">Loading history...</p>
        ) : statusHistory.length === 0 ? (
            <p className="text-sm text-slate-500">
            No status history available yet.
            </p>
        ) : (
            <div className="space-y-4">
            {statusHistory.map((item) => (
                <div
                key={item.id}
                className="flex flex-col gap-1 border-l-2 border-blue-500 pl-4"
                >
                <p className="font-semibold text-slate-900 dark:text-white">
                    {item.previous_status
                    ? item.previous_status.replaceAll("_", " ")
                    : "Initial"}{" "}
                    → {item.new_status.replaceAll("_", " ")}
                </p>

                <p className="text-xs text-slate-500">
                    {new Date(item.changed_at).toLocaleString()}
                </p>

                <p className="text-xs text-slate-500">
                    Changed by: {item.changed_by_name || "Unknown"}
                </p>

                {item.remarks && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                    {item.remarks}
                    </p>
                )}
                </div>
            ))}
            </div>
        )}
      </div>
      
      {/* Aircraft */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-5 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Plane size={19} />
          Aircraft Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <DetailItem
            label="Registration Number"
            value={flight.aircraft_registration}
          />
          <DetailItem
            label="Aircraft Model"
            value={flight.aircraft_model}
          />
        </div>
      </div>

      {/* Remarks */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Clock size={19} />
          Remarks
        </h2>

        <p className="text-sm text-slate-600 dark:text-slate-300">
          {flight.remarks || "No remarks available."}
        </p>
      </div>

    </div>
  );
}
