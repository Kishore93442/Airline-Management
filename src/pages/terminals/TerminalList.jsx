import EntityManagement from "../shared/EntityManagement";
import { createTerminal, deleteTerminal, getTerminals, updateTerminal } from "../../services/airportService";

const config = {
  title: "Terminal Management",
  eyebrow: "Airport management",
  description: "Manage airport terminals and their operational status.",
  singular: "terminal",
  plural: "Terminals",
  related: "airport",
  parentFilterParam: "airport",
  parentFilterLabel: "airports",
  parentFilterOptions: "airports",
  searchPlaceholder: "Search terminal name, code or airport...",
  orderingField: "name",
  defaultOrdering: "name",
  statuses: ["ACTIVE", "INACTIVE", "UNDER_CONSTRUCTION"],
  getList: getTerminals,
  create: createTerminal,
  update: updateTerminal,
  remove: deleteTerminal,
  getTitle: (item) => item.name,
  fields: [
    { name: "airport", label: "Airport", type: "select", optionsKey: "airports", required: true, full: true },
    { name: "name", label: "Terminal name", required: true, maxLength: 100, placeholder: "Terminal 1" },
    { name: "code", label: "Terminal code", required: true, maxLength: 10, placeholder: "T1" },
    { name: "status", label: "Status", type: "select", required: true, defaultValue: "ACTIVE", options: [
      { value: "ACTIVE", label: "Active" },
      { value: "INACTIVE", label: "Inactive" },
      { value: "UNDER_CONSTRUCTION", label: "Under construction" },
    ]},
  ],
  columns: [
    { key: "name", label: "Terminal" },
    { key: "code", label: "Code" },
    { key: "airport_name", label: "Airport" },
    { key: "status", label: "Status" },
  ],
};

export default function TerminalList() {
  return <EntityManagement config={config}/>;
}
