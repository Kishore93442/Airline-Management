import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  LoaderCircle,
  Pencil,
  Eye,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { getAirports, getTerminals } from "../../services/airportService";
import { getAircraftModels } from "../../services/fleetService";
import { getRoutes } from "../../services/routeService";
import { getAircraft } from "../../services/fleetService";
import { useNavigate } from "react-router-dom";

const STATUS_LABELS = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  UNDER_CONSTRUCTION: "Under construction",
  AVAILABLE: "Available",
  OCCUPIED: "Occupied",
  MAINTENANCE: "Maintenance",
  CLOSED: "Closed",
  IN_SERVICE: "In Service",
  RETIRED: "Retired",
  SCHEDULED: "Scheduled",
  BOARDING: "Boarding",
  DEPARTED: "Departed",
  IN_AIR: "In Air",
  LANDED: "Landed",
  DELAYED: "Delayed",
  CANCELLED: "Cancelled",
};

const STATUS_STYLES = {
  ACTIVE:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  AVAILABLE:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  INACTIVE:
    "bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300",
  UNDER_CONSTRUCTION:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  OCCUPIED: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  MAINTENANCE:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  CLOSED: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  IN_SERVICE: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  RETIRED:
    "bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300",
  SCHEDULED: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  BOARDING:
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  DEPARTED:
    "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  IN_AIR: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  LANDED: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
  DELAYED:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  CANCELLED: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
};

const INPUT =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";

function asList(data) {
  if (Array.isArray(data))
    return { results: data, count: data.length, next: null, previous: null };
  return {
    results: Array.isArray(data?.results) ? data.results : [],
    count: data?.count ?? data?.results?.length ?? 0,
    next: data?.next ?? null,
    previous: data?.previous ?? null,
  };
}

function errorText(error) {
  const data = error.response?.data;
  if (!data) return error.message || "Something went wrong. Please try again.";
  if (typeof data === "string") return data;
  return Object.entries(data)
    .map(([key, value]) => {
      const message = Array.isArray(value)
        ? value.join(", ")
        : typeof value === "object"
          ? JSON.stringify(value)
          : String(value);
      return `${key.replaceAll("_", " ")}: ${message}`;
    })
    .join(" | ");
}

function formatDateTimeLocal(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 16);
}

function EntityModal({
  config,
  item,
  options,
  onClose,
  onSave,
  saving,
  error,
}) {
  const initial = useMemo(
    () =>
      Object.fromEntries(
        config.fields.map((field) => {
          let value = item?.[field.name] ?? field.defaultValue ?? "";
          if (field.type === "datetime-local" && value)
            value = formatDateTimeLocal(value);
          return [field.name, value];
        }),
      ),
    [config, item],
  );

  const [form, setForm] = useState(initial);

  useEffect(() => setForm(initial), [initial]);

  const change = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {item ? `Edit ${config.singular}` : `Add ${config.singular}`}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Complete the information below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSave(form);
          }}
          className="space-y-5 px-6 py-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((field) => (
              <label
                key={field.name}
                className={`text-xs font-semibold text-slate-600 dark:text-slate-300 ${field.full ? "sm:col-span-2" : ""}`}
              >
                {field.label}
                {field.required ? " *" : ""}
                {field.type === "select" ? (
                  <select
                    className={INPUT}
                    name={field.name}
                    value={form[field.name]}
                    onChange={change}
                    required={field.required}
                  >
                    <option value="">Select {field.label.toLowerCase()}</option>
                    {(field.options || options[field.optionsKey] || []).map(
                      (option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ),
                    )}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    className={`${INPUT} min-h-24 resize-y`}
                    name={field.name}
                    value={form[field.name]}
                    onChange={change}
                    required={field.required}
                    maxLength={field.maxLength}
                    placeholder={
                      field.placeholder || `Enter ${field.label.toLowerCase()}`
                    }
                  />
                ) : (
                  <input
                    className={INPUT}
                    name={field.name}
                    type={field.type || "text"}
                    value={form[field.name]}
                    onChange={change}
                    required={field.required}
                    maxLength={field.maxLength}
                    placeholder={
                      field.placeholder || `Enter ${field.label.toLowerCase()}`
                    }
                  />
                )}
              </label>
            ))}
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 px-4 py-3 text-xs leading-5 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving && <LoaderCircle size={15} className="animate-spin" />}
              {item ? "Save changes" : `Create ${config.singular}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function EntityManagement({ config }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [parentFilter, setParentFilter] = useState("");
  const [ordering, setOrdering] = useState(
    config.defaultOrdering || config.orderingField,
  );
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [related, setRelated] = useState({
    airports: [],
    terminals: [],
    aircraftModels: [],
    routes: [],
    aircraft: [],
  });
  const navigate = useNavigate();

  const loadRelated = useCallback(async () => {
    setRelatedLoading(true);

    try {
      const [
        airportData,
        terminalData,
        aircraftModelData,
        routeData,
        aircraftData,
      ] = await Promise.all([
        ["airport", "terminal", "aircraft"].includes(config.related)
          ? getAirports({ page_size: 100 })
          : Promise.resolve([]),

        config.related === "terminal"
          ? getTerminals({ page_size: 100 })
          : Promise.resolve([]),

        config.related === "aircraft"
          ? getAircraftModels({ page_size: 100 })
          : Promise.resolve([]),

        config.related === "flight"
          ? getRoutes({ page_size: 100 })
          : Promise.resolve([]),

        config.related === "flight"
          ? getAircraft({ page_size: 100 })
          : Promise.resolve([]),
      ]);

      setRelated({
        airports: asList(airportData).results,
        terminals: asList(terminalData).results,
        aircraftModels: asList(aircraftModelData).results,
        routes: asList(routeData).results,
        aircraft: asList(aircraftData).results,
      });
    } catch {
      setRelated({
        airports: [],
        terminals: [],
        aircraftModels: [],
        routes: [],
        aircraft: [],
      });
    } finally {
      setRelatedLoading(false);
    }
  }, [config.related]);

  const loadRows = useCallback(async () => {
    setLoading(true);
    setPageError("");
    try {
      const params = { page, ordering };
      if (search) params.search = search;
      if (status) params.status = status;
      if (config.parentFilterParam && parentFilter)
        params[config.parentFilterParam] = parentFilter;
      const data = asList(await config.getList(params));
      setRows(data.results);
      setCount(data.count);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (error) {
      setPageError(errorText(error));
    } finally {
      setLoading(false);
    }
  }, [config, page, ordering, search, status, parentFilter]);

  useEffect(() => {
    loadRelated();
  }, [loadRelated]);
  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const openCreate = () => {
    setSelected(null);
    setFormError("");
    setModalOpen(true);
  };
  const openEdit = (item) => {
    setSelected(item);
    setFormError("");
    setModalOpen(true);
  };

  const save = async (form) => {
    setSaving(true);
    setFormError("");
    try {
      const payload = { ...form };
      config.fields.forEach((field) => {
        if (field.type === "select" && field.optionsKey) {
          payload[field.name] = payload[field.name]
            ? Number(payload[field.name])
            : field.required
              ? ""
              : null;
        }
        if (field.type === "date" && !field.required && !payload[field.name])
          payload[field.name] = null;
      });
      if (selected) await config.update(selected.id, payload);
      else await config.create(payload);
      setModalOpen(false);
      setNotice(
        `${config.singular} ${selected ? "updated" : "created"} successfully.`,
      );
      await loadRows();
      setTimeout(() => setNotice(""), 3500);
    } catch (error) {
      setFormError(errorText(error));
    } finally {
      setSaving(false);
    }
  };

  const handleStatusUpdate = async (item, newStatus) => {
    try {
      await config.updateStatus(item.id, newStatus);
      setNotice(`${config.singular} status updated successfully.`);
      await loadRows();
      setTimeout(() => setNotice(""), 3500);
    } catch (error) {
      setPageError(errorText(error));
    }
  };

  const remove = async (item) => {
    if (
      !window.confirm(
        `Delete ${config.singular.toLowerCase()} "${config.getTitle(item)}"? This action cannot be undone.`,
      )
    )
      return;
    try {
      await config.remove(item.id);
      setNotice(`${config.singular} deleted successfully.`);
      await loadRows();
      setTimeout(() => setNotice(""), 3500);
    } catch (error) {
      setPageError(errorText(error));
    }
  };

  const optionData = {
    airports: related.airports.map((airport) => ({
      value: airport.id,
      label: `${airport.name} (${airport.iata_code})`,
    })),
    terminals: related.terminals.map((terminal) => ({
      value: terminal.id,
      label: `${terminal.name} (${terminal.code})`,
    })),
    aircraftModels: related.aircraftModels.map((model) => ({
      value: model.id,
      label: `${model.manufacturer} ${model.model_name}`,
    })),
    routes: related.routes.map((route) => ({
      value: route.id,
      label: `${route.route_code} (${route.origin_airport_code} → ${route.destination_airport_code})`,
    })),
    aircraft: related.aircraft.map((item) => ({
      value: item.id,
      label: `${item.registration_number} - ${item.aircraft_model_name}`,
    })),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            {config.eyebrow}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {config.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {config.description}
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={relatedLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
        >
          <CirclePlus size={17} /> Add {config.singular}
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-500/10 dark:text-emerald-300">
          {notice}
        </div>
      )}
      {pageError && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-500/10 dark:text-rose-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span className="flex-1">{pageError}</span>
          <button
            type="button"
            onClick={loadRows}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setPage(1);
              setSearch(searchInput.trim());
            }}
            className="flex w-full gap-2 lg:max-w-md"
          >
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={config.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-slate-700"
            >
              Search
            </button>
          </form>
          <div className="flex flex-wrap items-center gap-2">
            {config.parentFilterParam && (
              <select
                value={parentFilter}
                onChange={(event) => {
                  setParentFilter(event.target.value);
                  setPage(1);
                }}
                className="max-w-52 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="">All {config.parentFilterLabel}</option>
                {(config.parentFilterOptions === "terminals"
                  ? optionData.terminals
                  : optionData.airports
                ).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="">All statuses</option>
              {config.statuses.map((value) => (
                <option key={value} value={value}>
                  {STATUS_LABELS[value] || value}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() =>
                setOrdering((current) =>
                  current === config.orderingField
                    ? `-${config.orderingField}`
                    : config.orderingField,
                )
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <ArrowDownUp size={15} />
              {ordering.startsWith("-") ? "Descending" : "Ascending"}
            </button>
            <button
              type="button"
              onClick={loadRows}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
              title="Refresh"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[11px] uppercase tracking-wider text-slate-400 dark:border-slate-800">
                {config.columns.map((column) => (
                  <th key={column.key} className="px-3 py-3 font-semibold">
                    {column.label}
                  </th>
                ))}
                <th className="px-3 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="py-16 text-center text-sm text-slate-500"
                  >
                    <LoaderCircle
                      className="mx-auto mb-2 animate-spin"
                      size={22}
                    />
                    Loading {config.plural.toLowerCase()}...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="py-16 text-center"
                  >
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      No {config.plural.toLowerCase()} found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Change your filters or add a{" "}
                      {config.singular.toLowerCase()}.
                    </p>
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    {config.columns.map((column) => {
                      const raw = column.render
                        ? column.render(item, related)
                        : item[column.key];
                      if (column.key === "status")
                        return (
                          <td key={column.key} className="px-3 py-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[item.status] || STATUS_STYLES.INACTIVE}`}
                            >
                              {STATUS_LABELS[item.status] || item.status}
                            </span>
                          </td>
                        );
                      return (
                        <td
                          key={column.key}
                          className="px-3 py-4 text-sm text-slate-700 dark:text-slate-200"
                        >
                          {raw || <span className="text-slate-400">—</span>}
                        </td>
                      );
                    })}
                    <td className="px-3 py-4">
                      <div className="flex justify-end gap-1">
                        {config.updateStatus && (
                          <select
                            value={item.status}
                            onChange={(event) =>
                              handleStatusUpdate(item, event.target.value)
                            }
                            title="Update flight status"
                            className="max-w-32 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                          >
                            {config.statuses.map((value) => (
                              <option key={value} value={value}>
                                {STATUS_LABELS[value] || value}
                              </option>
                            ))}
                          </select>
                        )}

                        {config.detailsPath && (
                          <button
                            type="button"
                            onClick={() => navigate(`${config.detailsPath}/${item.id}`)}
                            title="View details"
                            className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
                          >
                            <Eye size={16} />
                          </button>
                        )}                       

                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          title={`Edit ${config.singular}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => remove(item)}
                          title={`Delete ${config.singular}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Total {config.plural.toLowerCase()}:{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {count}
            </span>
          </p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={!previous || loading}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <span className="px-2 text-xs font-medium text-slate-500">
              Page {page}
            </span>
            <button
              type="button"
              disabled={!next || loading}
              onClick={() => setPage((value) => value + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {modalOpen && (
        <EntityModal
          config={config}
          item={selected}
          options={optionData}
          onClose={() => setModalOpen(false)}
          onSave={save}
          saving={saving}
          error={formError}
        />
      )}
    </div>
  );
}
