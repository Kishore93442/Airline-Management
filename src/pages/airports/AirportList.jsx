import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDownUp,
  Building2,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  LoaderCircle,
  MapPin,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import {
  createAirport,
  deleteAirport,
  getAirports,
  updateAirport,
} from "../../services/airportService";

const EMPTY_FORM = {
  name: "",
  iata_code: "",
  icao_code: "",
  city: "",
  country: "",
  timezone: "Asia/Kolkata",
  status: "ACTIVE",
};

const statusStyles = {
  ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300",
  INACTIVE: "bg-slate-100 text-slate-600 ring-slate-500/20 dark:bg-slate-700/40 dark:text-slate-300",
  UNDER_CONSTRUCTION: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300",
};

function getErrorMessage(error) {
  const data = error.response?.data;
  if (!data) return error.message || "Something went wrong. Please try again.";
  if (typeof data === "string") return data;
  return Object.entries(data)
    .map(([field, messages]) => {
      const message = Array.isArray(messages) ? messages.join(", ") : String(messages);
      return `${field === "non_field_errors" ? "Error" : field.replaceAll("_", " ")}: ${message}`;
    })
    .join(" | ");
}

function AirportFormModal({ airport, onClose, onSave, saving, error }) {
  const [form, setForm] = useState(() => airport ? {
    name: airport.name || "",
    iata_code: airport.iata_code || "",
    icao_code: airport.icao_code || "",
    city: airport.city || "",
    country: airport.country || "",
    timezone: airport.timezone || "Asia/Kolkata",
    status: airport.status || "ACTIVE",
  } : EMPTY_FORM);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: ["iata_code", "icao_code"].includes(name) ? value.toUpperCase() : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  const inputClass = "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{airport ? "Edit airport" : "Add airport"}</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Enter the airport details below.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Close</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 sm:col-span-2">
              Airport name *
              <input className={inputClass} name="name" value={form.name} onChange={handleChange} required maxLength={150} placeholder="Chennai International Airport" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              IATA code *
              <input className={inputClass} name="iata_code" value={form.iata_code} onChange={handleChange} required minLength={3} maxLength={3} pattern="[A-Za-z]{3}" placeholder="MAA" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              ICAO code *
              <input className={inputClass} name="icao_code" value={form.icao_code} onChange={handleChange} required minLength={4} maxLength={4} pattern="[A-Za-z]{4}" placeholder="VOMM" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              City *
              <input className={inputClass} name="city" value={form.city} onChange={handleChange} required maxLength={100} placeholder="Chennai" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Country *
              <input className={inputClass} name="country" value={form.country} onChange={handleChange} required maxLength={100} placeholder="India" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Timezone *
              <input className={inputClass} name="timezone" value={form.timezone} onChange={handleChange} required maxLength={100} placeholder="Asia/Kolkata" />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Status *
              <select className={inputClass} name="status" value={form.status} onChange={handleChange}>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="UNDER_CONSTRUCTION">Under construction</option>
              </select>
            </label>
          </div>

          {error && <div className="rounded-xl bg-rose-50 px-4 py-3 text-xs leading-5 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button>
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
              {saving && <LoaderCircle size={15} className="animate-spin" />}
              {airport ? "Save changes" : "Create airport"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AirportList() {
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [ordering, setOrdering] = useState("name");
  const [page, setPage] = useState(1);
  const [nextUrl, setNextUrl] = useState(null);
  const [previousUrl, setPreviousUrl] = useState(null);
  const [count, setCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAirport, setSelectedAirport] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchAirports = useCallback(async () => {
    setLoading(true);
    setPageError("");
    try {
      const data = await getAirports({
        ...(search ? { search } : {}),
        ...(status ? { status } : {}),
        ordering,
        page,
      });
      const rows = Array.isArray(data) ? data : data.results || [];
      setAirports(rows);
      setCount(Array.isArray(data) ? rows.length : data.count ?? rows.length);
      setNextUrl(Array.isArray(data) ? null : data.next);
      setPreviousUrl(Array.isArray(data) ? null : data.previous);
    } catch (error) {
      setPageError(getErrorMessage(error));
      setAirports([]);
    } finally {
      setLoading(false);
    }
  }, [search, status, ordering, page]);

  useEffect(() => {
    fetchAirports();
  }, [fetchAirports]);

  const submitSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const openCreate = () => {
    setSelectedAirport(null);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (airport) => {
    setSelectedAirport(airport);
    setFormError("");
    setModalOpen(true);
  };

  const saveAirport = async (payload) => {
    setSaving(true);
    setFormError("");
    try {
      if (selectedAirport) {
        await updateAirport(selectedAirport.id, payload);
        setNotice("Airport updated successfully.");
      } else {
        await createAirport(payload);
        setNotice("Airport created successfully.");
      }
      setModalOpen(false);
      await fetchAirports();
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const removeAirport = async (airport) => {
    const confirmed = window.confirm(`Delete ${airport.name} (${airport.iata_code})? This action cannot be undone.`);
    if (!confirmed) return;
    setNotice("");
    try {
      await deleteAirport(airport.id);
      setNotice("Airport deleted successfully.");
      await fetchAirports();
    } catch (error) {
      setPageError(getErrorMessage(error));
    }
  };

  const formatStatus = (value) => value?.replaceAll("_", " ") || "Unknown";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400"><Building2 size={14} /> Airport management</div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Airports</h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">Manage airport details, location information and operational status.</p>
        </div>
        <button type="button" onClick={openCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700">
          <CirclePlus size={17} /> Add airport
        </button>
      </div>

      {notice && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-500/10 dark:text-emerald-300">{notice}</div>}
      {pageError && <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-500/10 dark:text-rose-300"><AlertCircle size={17} className="mt-0.5 shrink-0" /><span className="flex-1">{pageError}</span><button type="button" onClick={fetchAirports} className="font-semibold underline">Retry</button></div>}

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <form onSubmit={submitSearch} className="flex w-full gap-2 lg:max-w-md">
            <div className="relative flex-1">
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search name, IATA, ICAO or city..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
            </div>
            <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600">Search</button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
              <option value="">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="UNDER_CONSTRUCTION">Under construction</option>
            </select>
            <button type="button" onClick={() => setOrdering((current) => current === "name" ? "-name" : "name")} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"><ArrowDownUp size={15} /> Name {ordering === "-name" ? "Z–A" : "A–Z"}</button>
            <button type="button" onClick={fetchAirports} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" title="Refresh"><RefreshCw size={16} /></button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[11px] uppercase tracking-wider text-slate-400 dark:border-slate-800">
                <th className="px-3 py-3 font-semibold">Airport</th>
                <th className="px-3 py-3 font-semibold">Codes</th>
                <th className="px-3 py-3 font-semibold">Location</th>
                <th className="px-3 py-3 font-semibold">Timezone</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr><td colSpan="6" className="py-16 text-center text-sm text-slate-500"><LoaderCircle className="mx-auto mb-2 animate-spin" size={22} />Loading airports...</td></tr>
              ) : airports.length === 0 ? (
                <tr><td colSpan="6" className="py-16 text-center"><MapPin className="mx-auto mb-2 text-slate-300" size={25} /><p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No airports found</p><p className="mt-1 text-xs text-slate-400">Try changing your search or add an airport.</p></td></tr>
              ) : airports.map((airport) => (
                <tr key={airport.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                  <td className="px-3 py-4"><p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{airport.name}</p><p className="mt-1 text-xs text-slate-400">ID: {airport.id}</p></td>
                  <td className="px-3 py-4"><div className="flex items-center gap-2"><span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{airport.iata_code}</span><span className="text-xs font-medium text-slate-500 dark:text-slate-400">{airport.icao_code}</span></div></td>
                  <td className="px-3 py-4"><p className="text-sm text-slate-700 dark:text-slate-200">{airport.city}</p><p className="mt-1 text-xs text-slate-400">{airport.country}</p></td>
                  <td className="px-3 py-4 text-xs text-slate-500 dark:text-slate-400">{airport.timezone}</td>
                  <td className="px-3 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ring-1 ring-inset ${statusStyles[airport.status] || statusStyles.INACTIVE}`}>{formatStatus(airport.status)}</span></td>
                  <td className="px-3 py-4"><div className="flex justify-end gap-1"><button type="button" onClick={() => openEdit(airport)} title="Edit airport" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"><Pencil size={16} /></button><button type="button" onClick={() => removeAirport(airport)} title="Delete airport" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total airports: <span className="font-semibold text-slate-700 dark:text-slate-200">{count}</span></p>
          <div className="flex items-center justify-end gap-2">
            <button type="button" disabled={!previousUrl || loading} onClick={() => setPage((value) => Math.max(1, value - 1))} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"><ChevronLeft size={15} /> Previous</button>
            <span className="px-2 text-xs font-medium text-slate-500">Page {page}</span>
            <button type="button" disabled={!nextUrl || loading} onClick={() => setPage((value) => value + 1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </section>

      {modalOpen && <AirportFormModal airport={selectedAirport} onClose={() => setModalOpen(false)} onSave={saveAirport} saving={saving} error={formError} />}
    </div>
  );
}
