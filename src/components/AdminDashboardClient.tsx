"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Gem,
  ShoppingCart,
  Boxes,
  Users,
  Plus,
  Trash2,
  AlertTriangle,
  ShieldAlert,
} from "lucide-react";
import { PRODUCTS, type Product } from "@/data/catalogue";

interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  totalLabel: string;
  status: "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";
  trackingNumber: string;
  date: string;
}

const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: "AUR-104820",
    customerName: "Camille Laurent",
    customerEmail: "camille@example.com",
    totalLabel: "$3,650 USD",
    status: "shipped",
    trackingNumber: "DHL-CA-992014",
    date: "2026-12-08",
  },
  {
    id: "AUR-104821",
    customerName: "Meera Nair",
    customerEmail: "meera@example.in",
    totalLabel: "₹1,52,000 INR",
    status: "processing",
    trackingNumber: "Pending Dispatch",
    date: "2026-12-09",
  },
  {
    id: "AUR-104822",
    customerName: "Daniel Vance",
    customerEmail: "daniel@example.ca",
    totalLabel: "$3,980 USD",
    status: "pending",
    trackingNumber: "—",
    date: "2026-12-09",
  },
];

const CUSTOMERS = [
  { name: "Camille Laurent", email: "camille@example.com", region: "Toronto, Canada", orders: 2 },
  { name: "Meera Nair", email: "meera@example.in", region: "Mumbai, India", orders: 1 },
  { name: "Daniel Vance", email: "daniel@example.ca", region: "Oakville, Canada", orders: 1 },
];

type TabKey = "analytics" | "products" | "orders" | "inventory" | "customers";

export default function AdminDashboardClient({
  supabaseConnected,
}: {
  supabaseConnected: boolean;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("analytics");
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ORDERS);

  // Add Product Form State
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<Product["category"]>("Rings");
  const [newPriceUSD, setNewPriceUSD] = useState("");
  const [newPriceINR, setNewPriceINR] = useState("");
  const [newStock, setNewStock] = useState("5");
  const [newMetal, setNewMetal] = useState("18k Solid Champagne Gold");

  const lowStockProducts = products.filter((p) => p.stock <= 5);
  const pendingOrdersCount = orders.filter(
    (o) => o.status === "pending" || o.status === "processing"
  ).length;

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPriceUSD || !newPriceINR) return;

    const slug = newName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const created: Product = {
      id: `aur-${Date.now()}`,
      slug,
      name: newName.trim(),
      subtitle: `${newMetal} · Handcrafted in Ontario`,
      category: newCategory,
      priceUSD: Number(newPriceUSD),
      priceINR: Number(newPriceINR),
      image: "/images/collection-rings.jpg",
      gallery: ["/images/collection-rings.jpg"],
      metal: newMetal,
      material: "Ethically Sourced Natural Diamonds",
      sizes: ["6", "7", "8"],
      variants: [newMetal],
      stock: Number(newStock) || 1,
      isNewArrival: true,
      description: "New AURÉLUNE atelier creation added via Admin Dashboard.",
      specifications: [{ label: "Origin", value: "Ontario, Canada" }],
    };

    setProducts((prev) => [created, ...prev]);
    setNewName("");
    setNewPriceUSD("");
    setNewPriceINR("");
    setNewStock("5");
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdateStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const handleUpdateOrderStatus = (
    id: string,
    status: AdminOrder["status"]
  ) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: "analytics", label: "Analytics", icon: LayoutDashboard },
    { key: "products", label: "Products", icon: Gem },
    { key: "orders", label: "Orders", icon: ShoppingCart },
    { key: "inventory", label: "Inventory", icon: Boxes },
    { key: "customers", label: "Customers", icon: Users },
  ];

  return (
    <div className="mx-auto max-w-7xl w-full px-6 py-12 lg:px-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C6A15B]/20 pb-8 mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-1">
            AURÉLUNE Executive Suite
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7]">
            Admin Dashboard
          </h1>
        </div>
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs border ${
            supabaseConnected
              ? "border-[#C6A15B]/50 text-[#C6A15B] bg-[#171717]"
              : "border-amber-500/40 text-amber-300 bg-amber-950/30"
          }`}
        >
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>
            {supabaseConnected
              ? "Verified Admin Session · Live Supabase Connected"
              : "Setup Mode — Add Supabase Keys in .env.local to Persist Live Data"}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                active
                  ? "bg-[#C6A15B] text-[#0B0B0B] border-[#C6A15B] font-medium"
                  : "bg-[#171717] text-[#F7F3EB]/80 border-[#C6A15B]/20 hover:border-[#C6A15B]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. ANALYTICS TAB */}
      {activeTab === "analytics" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Total Revenue (USD)", value: "$11,610", sub: "+18% this month" },
              { label: "Total Revenue (INR)", value: "₹1,52,000", sub: "India Razorpay" },
              { label: "Pending Orders", value: String(pendingOrdersCount), sub: `${orders.length} total orders` },
              { label: "Low-Stock Alerts", value: String(lowStockProducts.length), sub: "Items with ≤ 5 units" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#171717] border border-[#C6A15B]/20 p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F7F3EB]/60">
                  {stat.label}
                </p>
                <p className="font-serif text-3xl text-[#FDFBF7] mt-2">
                  {stat.value}
                </p>
                <p className="text-xs text-[#C6A15B] mt-2">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#171717] border border-[#C6A15B]/20 p-6">
              <h2 className="font-serif text-2xl text-[#FDFBF7] mb-4">
                Bestselling Creations
              </h2>
              <ul className="space-y-3 text-sm">
                {products
                  .filter((p) => p.isBestseller)
                  .map((p) => (
                    <li
                      key={p.id}
                      className="flex justify-between border-b border-[#0B0B0B] pb-2"
                    >
                      <span>{p.name}</span>
                      <span className="text-[#C6A15B]">
                        ${p.priceUSD.toLocaleString()} / ₹{p.priceINR.toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="bg-[#171717] border border-[#C6A15B]/20 p-6">
              <h2 className="font-serif text-2xl text-[#FDFBF7] mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#C6A15B]" />
                Low-Stock Products
              </h2>
              <ul className="space-y-3 text-sm">
                {lowStockProducts.map((p) => (
                  <li
                    key={p.id}
                    className="flex justify-between border-b border-[#0B0B0B] pb-2"
                  >
                    <span>{p.name}</span>
                    <span className="text-amber-300">{p.stock} left</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS TAB */}
      {activeTab === "products" && (
        <div className="space-y-10">
          <form
            onSubmit={handleAddProduct}
            className="bg-[#171717] border border-[#C6A15B]/25 p-6 space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#FDFBF7] flex items-center gap-2">
              <Plus className="h-5 w-5 text-[#C6A15B]" /> Add New Jewellery Piece
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                required
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Product Name (e.g., Aurora Diamond Ring)"
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as Product["category"])}
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              >
                <option value="Rings">Rings</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Pendants">Pendants</option>
                <option value="Wedding Collection">Wedding Collection</option>
                <option value="Engagement Collection">Engagement Collection</option>
              </select>
              <input
                required
                type="text"
                value={newMetal}
                onChange={(e) => setNewMetal(e.target.value)}
                placeholder="Metal (e.g., 18k Champagne Gold)"
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              />
              <input
                required
                type="number"
                min="1"
                value={newPriceUSD}
                onChange={(e) => setNewPriceUSD(e.target.value)}
                placeholder="Price in USD ($)"
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              />
              <input
                required
                type="number"
                min="1"
                value={newPriceINR}
                onChange={(e) => setNewPriceINR(e.target.value)}
                placeholder="Price in INR (₹)"
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              />
              <input
                required
                type="number"
                min="0"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="Initial Stock Quantity"
                className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-2.5 text-sm text-[#FDFBF7]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#C6A15B] text-[#0B0B0B] px-6 py-2.5 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] cursor-pointer"
            >
              Save Product
            </button>
          </form>

          <div className="overflow-x-auto border border-[#C6A15B]/20">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#171717] text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">USD</th>
                  <th className="p-4">INR</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#171717]/60">
                    <td className="p-4 font-medium text-[#FDFBF7]">{p.name}</td>
                    <td className="p-4 text-[#F7F3EB]/75">{p.category}</td>
                    <td className="p-4">${p.priceUSD.toLocaleString()}</td>
                    <td className="p-4">₹{p.priceINR.toLocaleString("en-IN")}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. ORDERS TAB */}
      {activeTab === "orders" && (
        <div className="overflow-x-auto border border-[#C6A15B]/20">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#171717] text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
              <tr>
                <th className="p-4">Order #</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Tracking</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171717]">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#171717]/60">
                  <td className="p-4 font-medium text-[#C6A15B]">{order.id}</td>
                  <td className="p-4">
                    <p>{order.customerName}</p>
                    <p className="text-xs text-[#F7F3EB]/55">{order.customerEmail}</p>
                  </td>
                  <td className="p-4">{order.totalLabel}</td>
                  <td className="p-4 text-xs">{order.trackingNumber}</td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleUpdateOrderStatus(
                          order.id,
                          e.target.value as AdminOrder["status"]
                        )
                      }
                      className="bg-[#0B0B0B] border border-[#C6A15B]/30 px-3 py-1.5 text-xs text-[#FDFBF7]"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. INVENTORY TAB */}
      {activeTab === "inventory" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-[#171717] border border-[#C6A15B]/20 p-5 flex items-center justify-between"
            >
              <div>
                <p className="font-serif text-xl text-[#FDFBF7]">{p.name}</p>
                <p className="text-xs text-[#F7F3EB]/60">{p.metal}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleUpdateStock(p.id, -1)}
                  className="border border-[#C6A15B]/30 px-3 py-1 text-sm hover:border-[#C6A15B] cursor-pointer"
                >
                  -
                </button>
                <span
                  className={`text-sm font-medium min-w-[32px] text-center ${
                    p.stock <= 5 ? "text-amber-300" : "text-[#FDFBF7]"
                  }`}
                >
                  {p.stock}
                </span>
                <button
                  type="button"
                  onClick={() => handleUpdateStock(p.id, 1)}
                  className="border border-[#C6A15B]/30 px-3 py-1 text-sm hover:border-[#C6A15B] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. CUSTOMERS TAB */}
      {activeTab === "customers" && (
        <div className="overflow-x-auto border border-[#C6A15B]/20">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#171717] text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Region</th>
                <th className="p-4">Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171717]">
              {CUSTOMERS.map((c) => (
                <tr key={c.email} className="hover:bg-[#171717]/60">
                  <td className="p-4 font-medium">{c.name}</td>
                  <td className="p-4 text-[#F7F3EB]/75">{c.email}</td>
                  <td className="p-4 text-[#F7F3EB]/75">{c.region}</td>
                  <td className="p-4 text-[#C6A15B]">{c.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

