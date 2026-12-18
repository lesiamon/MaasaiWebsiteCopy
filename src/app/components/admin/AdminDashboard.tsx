import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, BookOpen, Images, Calendar, LogOut, Plus, Pencil, Trash2, X, Check, Loader2, Shield } from "lucide-react";
import { api } from "./api";
import { toast } from "sonner";

interface Props { onLogout: () => void; }
type Tab = "beadwork" | "books" | "gallery" | "events";

function Modal({ title, fields, initial, onSave, onClose }: {
  title: string;
  fields: { key: string; label: string; type?: string; required?: boolean }[];
  initial?: any;
  onSave: (data: any) => Promise<void>;
  onClose: () => void;
}) {
  const [form, setForm] = useState<any>(initial || {});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try { await onSave(form); onClose(); }
    catch (err: any) { toast.error(err.message); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {fields.map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
              {f.type === "textarea" ? (
                <textarea value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  rows={3} required={f.required}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" />
              ) : (
                <input type={f.type || "text"} value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required={f.required}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" disabled={saving}
              className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function CrudTable({ items, columns, onEdit, onDelete, loading }: {
  items: any[]; columns: { key: string; label: string }[];
  onEdit: (item: any) => void; onDelete: (item: any) => void; loading: boolean;
}) {
  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 text-red-500 animate-spin" /></div>;
  if (!items.length) return <div className="text-center py-20 text-gray-400"><p className="text-lg">No items yet</p><p className="text-sm mt-1">Click "Add New" to get started</p></div>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            {columns.map(col => <th key={col.key} className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-400 font-medium">{col.label}</th>)}
            <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-400 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <motion.tr key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              {columns.map(col => (
                <td key={col.key} className="py-3 px-4 text-gray-700 max-w-xs truncate">
                  {col.key === "imageUrl" && item[col.key]
                    ? <img src={item[col.key]} alt="" className="w-12 h-10 object-cover rounded-lg" />
                    : item[col.key] || "—"}
                </td>
              ))}
              <td className="py-3 px-4">
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => onEdit(item)} className="p-1.5 hover:bg-blue-50 text-blue-500 rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => onDelete(item)} className="p-1.5 hover:bg-red-50 text-red-500 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tabConfig = {
  beadwork: {
    label: "Beadwork Products", icon: ShoppingBag,
    columns: [{ key: "name", label: "Name" }, { key: "price", label: "Price (KSH)" }, { key: "category", label: "Category" }, { key: "inStock", label: "In Stock" }, { key: "imageUrl", label: "Image" }],
    fields: [{ key: "name", label: "Product Name", required: true }, { key: "price", label: "Price (KSH)", type: "number", required: true }, { key: "category", label: "Category", required: true }, { key: "description", label: "Description", type: "textarea" }, { key: "imageUrl", label: "Image URL" }, { key: "inStock", label: "In Stock (yes/no)" }],
    getAll: api.getBeadwork, add: api.addBeadwork, update: api.updateBeadwork, delete: api.deleteBeadwork,
  },
  books: {
    label: "Books", icon: BookOpen,
    columns: [{ key: "title", label: "Title" }, { key: "author", label: "Author" }, { key: "price", label: "Price (KSH)" }, { key: "imageUrl", label: "Cover" }],
    fields: [{ key: "title", label: "Book Title", required: true }, { key: "author", label: "Author", required: true }, { key: "price", label: "Price (KSH)", type: "number", required: true }, { key: "description", label: "Description", type: "textarea" }, { key: "imageUrl", label: "Cover Image URL" }, { key: "pages", label: "Pages", type: "number" }],
    getAll: api.getBooks, add: api.addBook, update: api.updateBook, delete: api.deleteBook,
  },
  gallery: {
    label: "Gallery", icon: Images,
    columns: [{ key: "imageUrl", label: "Image" }, { key: "alt", label: "Caption" }, { key: "category", label: "Category" }],
    fields: [{ key: "imageUrl", label: "Image URL", required: true }, { key: "alt", label: "Caption / Alt Text", required: true }, { key: "category", label: "Category" }],
    getAll: api.getGallery, add: api.addGalleryImage, update: api.updateGalleryImage, delete: api.deleteGalleryImage,
  },
  events: {
    label: "Cultural Calendar", icon: Calendar,
    columns: [{ key: "title", label: "Event" }, { key: "date", label: "Date" }, { key: "location", label: "Location" }, { key: "type", label: "Type" }],
    fields: [{ key: "title", label: "Event Title", required: true }, { key: "date", label: "Date", type: "date", required: true }, { key: "location", label: "Location", required: true }, { key: "type", label: "Type (e.g. Ceremony, Festival)" }, { key: "description", label: "Description", type: "textarea" }, { key: "month", label: "Month" }],
    getAll: api.getEvents, add: api.addEvent, update: api.updateEvent, delete: api.deleteEvent,
  },
};

export function AdminDashboard({ onLogout }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("beadwork");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<{ mode: "add" | "edit"; item?: any } | null>(null);

  const config = tabConfig[activeTab];

  async function loadItems() {
    setLoading(true);
    try { setItems(Array.isArray(await config.getAll()) ? await config.getAll() : []); }
    catch (err: any) { toast.error("Failed to load: " + err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadItems(); }, [activeTab]);

  async function handleSave(data: any) {
    if (modal?.mode === "edit" && modal.item?.id) {
      await config.update(modal.item.id, data);
      toast.success("Updated successfully");
    } else {
      await config.add(data);
      toast.success("Added successfully");
    }
    loadItems();
  }

  async function handleDelete(item: any) {
    if (!confirm(`Delete "${item.name || item.title || item.alt}"?`)) return;
    try { await config.delete(item.id); toast.success("Deleted"); loadItems(); }
    catch (err: any) { toast.error(err.message); }
  }

  function handleLogout() {
    api.logout();
    localStorage.removeItem("admin_token");
    onLogout();
  }

  const tabs: Tab[] = ["beadwork", "books", "gallery", "events"];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-700 to-orange-600 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6" />
          <div>
            <h1 className="font-bold text-lg leading-none">Admin Dashboard</h1>
            <p className="text-white/70 text-xs mt-0.5">Maasai Cultural Website</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm transition-colors">
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>

      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tabConfig[tab].icon;
            return (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? "border-red-600 text-red-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                <Icon className="w-4 h-4" />{tabConfig[tab].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{config.label}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{items.length} item{items.length !== 1 ? "s" : ""}</p>
            </div>
            <button onClick={() => setModal({ mode: "add" })}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
              <Plus className="w-4 h-4" /> Add New
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <CrudTable items={items} columns={config.columns} onEdit={item => setModal({ mode: "edit", item })} onDelete={handleDelete} loading={loading} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <Modal title={modal.mode === "add" ? `Add ${config.label}` : `Edit ${config.label}`}
            fields={config.fields} initial={modal.item} onSave={handleSave} onClose={() => setModal(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
