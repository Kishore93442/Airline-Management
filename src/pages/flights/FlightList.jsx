
import EntityManagement from "../shared/EntityManagement";

import {
  createFlight,
  deleteFlight,
  getFlights,
  updateFlight,
  updateFlightStatus,
} from "../../services/flightService";

const config = {
  title: "Flight Management",
  eyebrow: "Flight operations",
  updateStatus: updateFlightStatus,
  description:
    "Manage flight schedules, route assignments, aircraft and operational status.",

  singular: "flight",
  plural: "Flights",

  related: "flight",
  detailsPath: "/flights",

  searchPlaceholder: "Search flight number, route or aircraft...",

  orderingField: "scheduled_departure",
  defaultOrdering: "-scheduled_departure",

  statuses: [
    "SCHEDULED",
    "BOARDING",
    "DEPARTED",
    "IN_AIR",
    "LANDED",
    "DELAYED",
    "CANCELLED",
  ],

  getList: getFlights,
  create: createFlight,
  update: updateFlight,
  remove: deleteFlight,

  getTitle: (item) => item.flight_number,

  fields: [
    {
      name: "flight_number",
      label: "Flight number",
      required: true,
      placeholder: "AO101",
    },
    {
      name: "route",
      label: "Route",
      type: "select",
      optionsKey: "routes",
      required: true,
    },
    {
      name: "aircraft",
      label: "Aircraft",
      type: "select",
      optionsKey: "aircraft",
      required: true,
    },
    {
      name: "scheduled_departure",
      label: "Scheduled departure",
      type: "datetime-local",
      required: true,
    },
    {
      name: "scheduled_arrival",
      label: "Scheduled arrival",
      type: "datetime-local",
      required: true,
    },
    {
      name: "actual_departure",
      label: "Actual departure",
      type: "datetime-local",
    },

    {
      name: "actual_arrival",
      label: "Actual arrival",
      type: "datetime-local",
    },
    {
      name: "status",
      label: "Flight status",
      type: "select",
      required: true,
      defaultValue: "SCHEDULED",
      options: [
        { value: "SCHEDULED", label: "Scheduled" },
        { value: "BOARDING", label: "Boarding" },
        { value: "DEPARTED", label: "Departed" },
        { value: "IN_AIR", label: "In Air" },
        { value: "LANDED", label: "Landed" },
        { value: "DELAYED", label: "Delayed" },
        { value: "CANCELLED", label: "Cancelled" },
      ],
    },
    {
      name: "remarks",
      label: "Remarks",
      type: "textarea",
      placeholder: "Enter flight remarks...",
    },
  ],

  columns: [
    {
      key: "flight_number",
      label: "Flight number",
    },
    {
      key: "route_code",
      label: "Route",
      render: (item) =>
        `${item.origin_airport_code} → ${item.destination_airport_code}`,
    },
    {
      key: "aircraft_registration",
      label: "Aircraft",
    },
    {
      key: "scheduled_departure",
      label: "Departure",
      render: (item) =>
        new Date(item.scheduled_departure).toLocaleString(),
    },
    {
      key: "scheduled_arrival",
      label: "Arrival",
      render: (item) =>
        new Date(item.scheduled_arrival).toLocaleString(),
    },
    {
      key: "actual_departure",
      label: "Actual departure",
      render: (item) =>
        item.actual_departure
        ? new Date(item.actual_departure).toLocaleString()
        : "—",
    },
    {
      key: "actual_arrival",
      label: "Actual arrival",
      render: (item) =>
        item.actual_arrival
        ? new Date(item.actual_arrival).toLocaleString()
        : "—",
    },
    {
      key: "status",
      label: "Status",
    },
  ],
};

export default function FlightList() {
  return <EntityManagement config={config} />;
}
