
import EntityManagement from "../shared/EntityManagement";

import {
  createRoute,
  deleteRoute,
  getRoutes,
  updateRoute,
} from "../../services/routeService";

const config = {
  title: "Route Management",
  eyebrow: "Flight operations",
  description: "Manage airline routes, airport connections, and estimated travel durations.",

  singular: "route",
  plural: "Routes",

  related: "airport",

  searchPlaceholder: "Search route code or airport...",

  orderingField: "route_code",
  defaultOrdering: "route_code",

  statuses: ["ACTIVE", "INACTIVE"],

  getList: getRoutes,
  create: createRoute,
  update: updateRoute,
  remove: deleteRoute,

  getTitle: (item) => item.route_code,

  fields: [
    {
      name: "route_code",
      label: "Route code",
      required: true,
      maxLength: 20,
      placeholder: "CJB-MAA",
      full: true,
    },
    {
      name: "origin_airport",
      label: "Origin airport",
      type: "select",
      optionsKey: "airports",
      required: true,
    },
    {
      name: "destination_airport",
      label: "Destination airport",
      type: "select",
      optionsKey: "airports",
      required: true,
    },
    {
      name: "distance_km",
      label: "Distance (KM)",
      type: "number",
      required: true,
      placeholder: "425.50",
    },
    {
      name: "estimated_duration_minutes",
      label: "Duration (minutes)",
      type: "number",
      required: true,
      placeholder: "75",
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "ACTIVE",
      options: [
        { value: "ACTIVE", label: "Active" },
        { value: "INACTIVE", label: "Inactive" },
      ],
    },
  ],

  columns: [
    {
      key: "route_code",
      label: "Route code",
    },
    {
      key: "origin_airport_name",
      label: "Origin",
      render: (item) =>
        `${item.origin_airport_name} (${item.origin_airport_code})`,
    },
    {
      key: "destination_airport_name",
      label: "Destination",
      render: (item) =>
        `${item.destination_airport_name} (${item.destination_airport_code})`,
    },
    {
      key: "distance_km",
      label: "Distance (KM)",
      render: (item) => `${item.distance_km} km`,
    },
    {
      key: "estimated_duration_minutes",
      label: "Duration",
      render: (item) => `${item.estimated_duration_minutes} min`,
    },
    {
      key: "status",
      label: "Status",
    },
  ],
};

export default function RouteList() {
  return <EntityManagement config={config} />;
}
