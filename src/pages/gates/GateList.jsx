import EntityManagement from "../shared/EntityManagement";
import { createGate, deleteGate, getGates, updateGate } from "../../services/airportService";

const config = {
  title: "Gate Management",
  eyebrow: "Airport management",
  description: "Manage boarding gates, terminal assignments and availability.",
  singular: "gate",
  plural: "Gates",
  related: "terminal",
  parentFilterParam: "terminal",
  parentFilterLabel: "terminals",
  parentFilterOptions: "terminals",
  searchPlaceholder: "Search gate number, terminal or airport...",
  orderingField: "gate_number",
  defaultOrdering: "gate_number",
  statuses: ["AVAILABLE", "OCCUPIED", "MAINTENANCE", "CLOSED"],
  getList: getGates,
  create: createGate,
  update: updateGate,
  remove: deleteGate,
  getTitle: (item) => item.gate_number,
  fields: [
    { name: "terminal", label: "Terminal", type: "select", optionsKey: "terminals", required: true, full: true },
    { name: "gate_number", label: "Gate number", required: true, maxLength: 10, placeholder: "A1" },
    { name: "status", label: "Status", type: "select", required: true, defaultValue: "AVAILABLE", options: [
      { value: "AVAILABLE", label: "Available" },
      { value: "OCCUPIED", label: "Occupied" },
      { value: "MAINTENANCE", label: "Maintenance" },
      { value: "CLOSED", label: "Closed" },
    ]},
  ],
  columns: [
    { key: "gate_number", label: "Gate" },
    { key: "terminal_name", label: "Terminal" },
    { key: "airport_name", label: "Airport" },
    { key: "status", label: "Status" },
  ],
};

export default function GateList() {
  return <EntityManagement config={config}/>;
}
