import EntityManagement from "../shared/EntityManagement";

import {
  createAircraftModel,
  deleteAircraftModel,
  getAircraftModels,
  updateAircraftModel,
} from "../../services/fleetService";

const config = {
  title: "Aircraft Models",
  eyebrow: "Fleet management",
  description: "Manage aircraft manufacturers, models, capacity and range.",

  singular: "aircraft model",
  plural: "Aircraft Models",

  searchPlaceholder: "Search manufacturer or model...",

  orderingField: "model_name",
  defaultOrdering: "model_name",

  statuses: [],

  getList: getAircraftModels,
  create: createAircraftModel,
  update: updateAircraftModel,
  remove: deleteAircraftModel,

  getTitle: (item) => `${item.manufacturer} ${item.model_name}`,

  fields: [
    {
      name: "manufacturer",
      label: "Manufacturer",
      required: true,
      maxLength: 100,
      placeholder: "Airbus",
    },
    {
      name: "model_name",
      label: "Model name",
      required: true,
      maxLength: 100,
      placeholder: "A320",
    },
    {
      name: "aircraft_type",
      label: "Aircraft type",
      required: true,
      maxLength: 50,
      placeholder: "Narrow Body",
    },
    {
      name: "seat_capacity",
      label: "Seat capacity",
      type: "number",
      required: true,
      placeholder: "180",
    },
    {
      name: "max_range_km",
      label: "Maximum range (KM)",
      type: "number",
      required: true,
      placeholder: "6300",
    },
  ],

  columns: [
    { key: "manufacturer", label: "Manufacturer" },
    { key: "model_name", label: "Model" },
    { key: "aircraft_type", label: "Type" },
    { key: "seat_capacity", label: "Seats" },
    {
      key: "max_range_km",
      label: "Maximum range",
      render: (item) => `${item.max_range_km} km`,
    },
  ],
};

export default function AircraftModelList() {
  return <EntityManagement config={config} />;
}
