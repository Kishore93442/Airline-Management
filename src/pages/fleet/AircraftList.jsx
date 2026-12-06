import EntityManagement from "../shared/EntityManagement";

import {
  createAircraft,
  deleteAircraft,
  getAircraft,
//   getAircraftModels,
  updateAircraft,
} from "../../services/fleetService";

// import { getAirports } from "../../services/airportService";

const config = {
  title: "Aircraft Management",
  eyebrow: "Fleet management",
  description:
    "Manage aircraft registration, model, location and operational status.",

  singular: "aircraft",
  plural: "Aircraft",

  related: "aircraft",

  searchPlaceholder: "Search registration or serial number...",

  orderingField: "registration_number",
  defaultOrdering: "registration_number",

  statuses: ["AVAILABLE", "IN_SERVICE", "MAINTENANCE", "RETIRED"],

  getList: getAircraft,
  create: createAircraft,
  update: updateAircraft,
  remove: deleteAircraft,

  getTitle: (item) => item.registration_number,

  fields: [
    {
      name: "aircraft_model",
      label: "Aircraft model",
      type: "select",
      optionsKey: "aircraftModels",
      required: true,
    },
    {
      name: "registration_number",
      label: "Registration number",
      required: true,
      placeholder: "VT-ABC",
    },
    {
      name: "serial_number",
      label: "Serial number",
      required: true,
      placeholder: "AIR320001",
    },
    {
      name: "manufacture_date",
      label: "Manufacture date",
      type: "date",
      required: true,
    },
    {
      name: "delivery_date",
      label: "Delivery date",
      type: "date",
    },
    {
      name: "current_airport",
      label: "Current airport",
      type: "select",
      optionsKey: "airports",
    },
    {
      name: "total_flight_hours",
      label: "Total flight hours",
      type: "number",
      required: true,
      placeholder: "125.50",
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "AVAILABLE",
      options: [
        { value: "AVAILABLE", label: "Available" },
        { value: "IN_SERVICE", label: "In Service" },
        { value: "MAINTENANCE", label: "Maintenance" },
        { value: "RETIRED", label: "Retired" },
      ],
    },
  ],

  columns: [
    { key: "registration_number", label: "Registration" },
    {
      key: "aircraft_model_name",
      label: "Aircraft model",
      render: (item) => `${item.manufacturer} ${item.aircraft_model_name}`,
    },
    { key: "current_airport_name", label: "Current airport" },
    {
      key: "total_flight_hours",
      label: "Flight hours",
    },
    { key: "status", label: "Status" },
  ],
};

export default function AircraftList() {
  return <EntityManagement config={config} />;
}
