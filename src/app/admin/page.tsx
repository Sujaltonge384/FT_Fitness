"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Check,
  CreditCard,
  Download,
  Dumbbell,
  Eye,
  EyeOff,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  User,
  Users,
} from "lucide-react";
import { GoogleIcon } from "@/components/Icons";
import {
  DEFAULT_GYM_DATA,
  DEFAULT_STRONG_ADMIN_PASSWORD,
  GalleryPhoto,
  GymSiteData,
  LeadItem,
  ReviewItem,
  TransformationItem,
  compressImageFile,
  createWhatsAppLink,
  evaluatePasswordStrength,
  hashPassword,
  loadGymData,
  resetGymData,
  saveGymData,
  subscribeGymData,
  verifyAdminPassword,
} from "@/lib/gymStore";

type TabId =
  | "dashboard"
  | "leads"
  | "site"
  | "sponsor"
  | "online"
  | "coach"
  | "results"
  | "plans"
  | "programs"
  | "gallery"
  | "reels"
  | "faq"
  | "reviews"
  | "security";

const SESSION_KEY = "ft_admin_v4_unlocked";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loginErr, setLoginErr] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState<number>(0);

  const [tab, setTab] = useState<TabId>("dashboard");
  const [data, setData] = useState<GymSiteData>(DEFAULT_GYM_DATA);
  const [toast, setToast] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  // Password changer state
  const [curPw, setCurPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confPw, setConfPw] = useState("");
  const [showNewPw, setShowNewPw] = useState(false);
  const [pwChangeMsg, setPwChangeMsg] = useState<string | null>(null);

  useEffect(() => {
    setData(loadGymData());
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
      setUnlocked(true);
    }
    return subscribeGymData(setData);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const commit = (next: GymSiteData, msg = "Saved! Live site updated.") => {
    setData(next);
    notify(
      saveGymData(next)
        ? msg
        : "Storage full — delete a large uploaded image or use a URL."
    );
  };

  const uploadImg = async (file: File, done: (url: string) => void) => {
    try {
      const url = await compressImageFile(file, 960, 0.72);
      done(url);
    } catch {
      notify("Could not process image.");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (lockUntil > now) {
      const secs = Math.ceil((lockUntil - now) / 1000);
      setLoginErr(`Too many attempts. Wait ${secs}s before trying again.`);
      return;
    }

    const ok = await verifyAdminPassword(
      pwInput.trim(),
      data.config.adminPasswordHash
    );
    if (ok) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setUnlocked(true);
      setLoginErr("");
      setAttempts(0);
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockUntil(Date.now() + 30_000);
        setAttempts(0);
        setLoginErr("Locked for 30 seconds after 5 incorrect attempts.");
      } else {
        setLoginErr(
          `Incorrect password (${5 - nextAttempts} attempts left before 30s lock).`
        );
      }
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwChangeMsg(null);
    const curValid = await verifyAdminPassword(
      curPw.trim(),
      data.config.adminPasswordHash
    );
    if (!curValid) {
      setPwChangeMsg("Current password is incorrect.");
      return;
    }
    const strength = evaluatePasswordStrength(newPw);
    if (!strength.isStrong) {
      setPwChangeMsg(
        "Use a stronger password: 8+ chars with uppercase, lowercase, number, and symbol."
      );
      return;
    }
    if (newPw !== confPw) {
      setPwChangeMsg("New passwords do not match.");
      return;
    }
    const newHash = await hashPassword(newPw.trim());
    commit(
      { ...data, config: { ...data.config, adminPasswordHash: newHash } },
      "Admin password updated securely!"
    );
    setCurPw("");
    setNewPw("");
    setConfPw("");
    setPwChangeMsg("Password updated! Use the new password on next login.");
  };

  const handleGoogleSync = async () => {
    setSyncing(true);
    setSyncMsg(null);
    try {
      const q = data.config.googlePlaceId
        ? `?placeId=${encodeURIComponent(data.config.googlePlaceId)}`
        : "";
      const res = await fetch(`/api/google-reviews${q}`);
      const json = await res.json();
      if (!res.ok || !json.connected) {
        setSyncMsg(json.error || "Google API not configured yet.");
      } else {
        commit(
          {
            ...data,
            config: {
              ...data.config,
              overallRating: json.rating || data.config.overallRating,
              totalReviewCount:
                json.totalReviewCount || data.config.totalReviewCount,
              googleReviewWriteUrl:
                json.googleMapsUri || data.config.googleReviewWriteUrl,
            },
            reviews: json.reviews.length
              ? json.reviews.map((r: ReviewItem) => ({
                  ...r,
                  title: "Verified Google Review",
                }))
              : data.reviews,
          },
          "Synced live Google Reviews!"
        );
        setSyncMsg(`Synced ${json.reviews.length} real Google reviews.`);
      }
    } catch {
      setSyncMsg("Failed contacting /api/google-reviews.");
    } finally {
      setSyncing(false);
    }
  };

  const newLeads = data.leads.filter((l) => l.status === "New").length;
  const strength = evaluatePasswordStrength(newPw);

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-[28px] border border-white/15 bg-[#121212] p-8 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-full bg-white text-black font-[family-name:var(--font-display)] font-bold text-xs flex items-center justify-center">
              FT
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-display)] font-bold text-lg tracking-[0.1em]">
                {data.config.name}
              </h1>
              <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                Protected Owner Console
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={pwInput}
                onChange={(e) => setPwInput(e.target.value)}
                placeholder="Enter strong admin password"
                className="w-full rounded-2xl bg-[#070707] border border-white/20 pl-4 pr-11 py-3.5 text-sm outline-none focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
              >
                {showPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {loginErr && <p className="text-xs text-red-400">{loginErr}</p>}
            <button
              type="submit"
              className="w-full rounded-full py-3.5 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] cursor-pointer hover:bg-zinc-200 inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Unlock Admin
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2 text-xs text-zinc-500">
            {!data.config.adminPasswordHash && (
              <p className="text-[11px] text-zinc-400">
                Default demo password:{" "}
                <code className="text-white">
                  {DEFAULT_STRONG_ADMIN_PASSWORD}
                </code>
              </p>
            )}
            <Link href="/" className="text-zinc-300 hover:text-white self-end">
              ← Back to Live Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: {
    id: TabId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "leads", label: "Leads", icon: <Inbox className="w-4 h-4" />, badge: newLeads || undefined },
    { id: "online", label: "Online Training", icon: <Globe className="w-4 h-4" /> },
    { id: "sponsor", label: "Sponsor", icon: <Award className="w-4 h-4" /> },
    { id: "site", label: "Site & Logo", icon: <Settings className="w-4 h-4" /> },
    { id: "coach", label: "Coach (3 Cards)", icon: <User className="w-4 h-4" /> },
    { id: "results", label: "Before / After", icon: <Users className="w-4 h-4" /> },
    { id: "plans", label: "Plans & Prices", icon: <CreditCard className="w-4 h-4" /> },
    { id: "programs", label: "Programs", icon: <Dumbbell className="w-4 h-4" /> },
    { id: "gallery", label: "Gallery", icon: <ImageIcon className="w-4 h-4" /> },
    { id: "reels", label: "Video Reels", icon: <Play className="w-4 h-4" /> },
    { id: "faq", label: "FAQs", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "reviews", label: "Reviews", icon: <Star className="w-4 h-4" /> },
    { id: "security", label: "Password", icon: <KeyRound className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col lg:flex-row">
      {toast && (
        <div className="fixed top-5 right-5 z-[100] rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" /> {toast}
        </div>
      )}

      <aside className="lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-[#101010] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between z-40 overflow-y-auto">
        <div>
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white text-black font-bold text-xs flex items-center justify-center">
                FT
              </div>
              <span className="font-[family-name:var(--font-display)] font-bold text-sm tracking-[0.12em]">
                CMS ADMIN
              </span>
            </div>
            <button
              onClick={() => {
                window.sessionStorage.removeItem(SESSION_KEY);
                setUnlocked(false);
              }}
              className="lg:hidden p-2 text-zinc-400"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex lg:flex-col overflow-x-auto p-2 gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-colors cursor-pointer ${
                  tab === t.id
                    ? "bg-white text-black font-bold"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2">
                  {t.icon}
                  {t.label}
                </span>
                {t.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      tab === t.id
                        ? "bg-black text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="w-full rounded-full py-2.5 bg-white text-black text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5"
          >
            Live Site <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => {
              window.sessionStorage.removeItem(SESSION_KEY);
              setUnlocked(false);
            }}
            className="w-full py-2 text-xs text-zinc-500 hover:text-white cursor-pointer"
          >
            Lock Admin
          </button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 p-5 sm:p-8 max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold">
            {tabs.find((t) => t.id === tab)?.label}
          </h1>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                const blob = new Blob([JSON.stringify(data, null, 2)], {
                  type: "application/json",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "ft-fitness-backup.json";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="rounded-full border border-white/20 px-4 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer hover:bg-white hover:text-black"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
            <button
              onClick={() => {
                if (confirm("Reset all demo data to default?")) {
                  setData(resetGymData());
                  notify("Reset complete.");
                }
              }}
              className="rounded-full border border-white/20 px-4 py-2 text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <Link
              href="/"
              className="lg:hidden rounded-full bg-white text-black px-4 py-2 text-xs font-bold inline-flex items-center gap-1"
            >
              Site <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* OVERVIEW */}
        {tab === "dashboard" && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { l: "Total Leads", v: data.leads.length },
              { l: "New Leads", v: newLeads },
              {
                l: "Online Leads",
                v: data.leads.filter((l) => l.trainingType === "Online Coaching")
                  .length,
              },
              { l: "Rating", v: `${data.config.overallRating.toFixed(1)} ★` },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl bg-[#121212] border border-white/12 p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  {s.l}
                </p>
                <p className="font-[family-name:var(--font-display)] text-3xl font-bold mt-2">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* LEADS */}
        {tab === "leads" && (
          <div className="space-y-4">
            {data.leads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl bg-[#121212] border border-white/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-lg">{lead.name}</p>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-[0.14em] rounded-full px-2.5 py-0.5 ${
                        lead.trainingType === "Online Coaching"
                          ? "bg-white text-black"
                          : "border border-white/25 text-zinc-300"
                      }`}
                    >
                      {lead.trainingType || "In-Gym"}
                    </span>
                    {lead.city && (
                      <span className="text-[10px] text-zinc-400">
                        · {lead.city}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    {lead.phone} · {lead.goal} · {lead.batch}
                  </p>
                  {lead.message && (
                    <p className="text-xs text-zinc-300 mt-1.5 italic">
                      &ldquo;{lead.message}&rdquo;
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      commit({
                        ...data,
                        leads: data.leads.map((l) =>
                          l.id === lead.id
                            ? {
                                ...l,
                                status: e.target.value as LeadItem["status"],
                              }
                            : l
                        ),
                      })
                    }
                    className="rounded-xl bg-[#070707] border border-white/20 px-3 py-2 text-xs"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Joined</option>
                  </select>
                  <a
                    href={createWhatsAppLink(
                      lead.phone.length === 10 ? `91${lead.phone}` : lead.phone,
                      `Hi ${lead.name}! This is ${data.config.name} regarding your ${lead.trainingType || "In-Gym"} inquiry for ${lead.goal}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white text-black px-4 py-2 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Reply
                  </a>
                  <button
                    onClick={() =>
                      commit({
                        ...data,
                        leads: data.leads.filter((l) => l.id !== lead.id),
                      })
                    }
                    className="p-2 border border-white/15 rounded-xl text-zinc-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ONLINE TRAINING EDITOR */}
        {tab === "online" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/12 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Show Online Training Section</h3>
                <button
                  onClick={() =>
                    commit({
                      ...data,
                      onlineTraining: {
                        ...data.onlineTraining,
                        enabled: !data.onlineTraining.enabled,
                      },
                    })
                  }
                  className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    data.onlineTraining.enabled
                      ? "bg-white text-black"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {data.onlineTraining.enabled ? "ON" : "OFF"}
                </button>
              </div>
              <input
                value={data.onlineTraining.headline}
                onChange={(e) =>
                  setData({
                    ...data,
                    onlineTraining: {
                      ...data.onlineTraining,
                      headline: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-sm font-bold"
              />
              <textarea
                rows={2}
                value={data.onlineTraining.subheadline}
                onChange={(e) =>
                  setData({
                    ...data,
                    onlineTraining: {
                      ...data.onlineTraining,
                      subheadline: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs"
              />
              <input
                value={data.onlineTraining.trustLine}
                onChange={(e) =>
                  setData({
                    ...data,
                    onlineTraining: {
                      ...data.onlineTraining,
                      trustLine: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {data.onlineTraining.packages.map((pkg, i) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 p-5 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={pkg.name}
                      onChange={(e) => {
                        const packages = [...data.onlineTraining.packages];
                        packages[i] = { ...pkg, name: e.target.value };
                        setData({
                          ...data,
                          onlineTraining: { ...data.onlineTraining, packages },
                        });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                    />
                    <input
                      value={pkg.price}
                      onChange={(e) => {
                        const packages = [...data.onlineTraining.packages];
                        packages[i] = { ...pkg, price: e.target.value };
                        setData({
                          ...data,
                          onlineTraining: { ...data.onlineTraining, packages },
                        });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={pkg.features.join("\n")}
                    onChange={(e) => {
                      const packages = [...data.onlineTraining.packages];
                      packages[i] = {
                        ...pkg,
                        features: e.target.value.split("\n"),
                      };
                      setData({
                        ...data,
                        onlineTraining: { ...data.onlineTraining, packages },
                      });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => commit(data, "Online training updated!")}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Online Training
            </button>
          </div>
        )}

        {/* SPONSOR EDITOR */}
        {tab === "sponsor" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/12 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Official Sponsor Spotlight</h3>
                  <p className="text-xs text-zinc-400">
                    Powerstorm Nutrition banner &amp; member discount code.
                  </p>
                </div>
                <button
                  onClick={() =>
                    commit({
                      ...data,
                      sponsor: {
                        ...data.sponsor,
                        enabled: !data.sponsor.enabled,
                      },
                    })
                  }
                  className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    data.sponsor.enabled
                      ? "bg-white text-black"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {data.sponsor.enabled ? "ON" : "OFF"}
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  value={data.sponsor.name}
                  onChange={(e) =>
                    setData({
                      ...data,
                      sponsor: { ...data.sponsor, name: e.target.value },
                    })
                  }
                  placeholder="Sponsor Name"
                  className="rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-sm font-bold"
                />
                <input
                  value={data.sponsor.offerCode}
                  onChange={(e) =>
                    setData({
                      ...data,
                      sponsor: { ...data.sponsor, offerCode: e.target.value },
                    })
                  }
                  placeholder="Coupon / Member Code"
                  className="rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-sm font-bold"
                />
                <input
                  value={data.sponsor.badge}
                  onChange={(e) =>
                    setData({
                      ...data,
                      sponsor: { ...data.sponsor, badge: e.target.value },
                    })
                  }
                  placeholder="Badge Label"
                  className="rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs"
                />
                <label className="rounded-xl border border-white/20 px-3.5 py-2.5 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:bg-white hover:text-black">
                  <Upload className="w-3.5 h-3.5" /> Upload Sponsor Logo
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f)
                        uploadImg(f, (logoUrl) =>
                          commit({
                            ...data,
                            sponsor: { ...data.sponsor, logoUrl },
                          })
                        );
                    }}
                  />
                </label>
              </div>
              <textarea
                rows={2}
                value={data.sponsor.tagline}
                onChange={(e) =>
                  setData({
                    ...data,
                    sponsor: { ...data.sponsor, tagline: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs"
              />
              <input
                value={data.sponsor.offerText}
                onChange={(e) =>
                  setData({
                    ...data,
                    sponsor: { ...data.sponsor, offerText: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs"
              />
            </div>

            <button
              onClick={() => commit(data, "Sponsor details saved!")}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Sponsor
            </button>
          </div>
        )}

        {/* SECURITY & CHANGE PASSWORD */}
        {tab === "security" && (
          <div className="max-w-lg space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/12 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-white" />
                <div>
                  <h3 className="font-bold">Change Owner Admin Password</h3>
                  <p className="text-xs text-zinc-400">
                    Password is hashed before saving—never stored in plain text.
                  </p>
                </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-3">
                <input
                  type="password"
                  required
                  value={curPw}
                  onChange={(e) => setCurPw(e.target.value)}
                  placeholder="Current Password"
                  className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-3 text-sm outline-none focus:border-white"
                />
                <div className="relative">
                  <input
                    type={showNewPw ? "text" : "password"}
                    required
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="New Strong Password"
                    className="w-full rounded-xl bg-[#070707] border border-white/15 pl-3.5 pr-10 py-3 text-sm outline-none focus:border-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  >
                    {showNewPw ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {newPw && (
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-zinc-400">
                      <span>Strength:</span>
                      <span className="font-bold text-white">
                        {strength.label}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-white transition-all"
                        style={{ width: `${(strength.score / 5) * 100}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-zinc-500">
                      Include 8+ chars, uppercase, lowercase, number &amp;
                      symbol.
                    </p>
                  </div>
                )}

                <input
                  type="password"
                  required
                  value={confPw}
                  onChange={(e) => setConfPw(e.target.value)}
                  placeholder="Confirm New Password"
                  className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-3 text-sm outline-none focus:border-white"
                />

                {pwChangeMsg && (
                  <p className="text-xs text-zinc-200 bg-white/5 border border-white/10 p-3 rounded-xl">
                    {pwChangeMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-white text-black py-3 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-zinc-200"
                >
                  Update Admin Password
                </button>
              </form>
            </div>
          </div>
        )}

        {/* SITE & LOGO */}
        {tab === "site" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/12 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Top Offer Banner</h3>
                  <p className="text-xs text-zinc-400">
                    Toggle seasonal discounts or new batch alerts.
                  </p>
                </div>
                <button
                  onClick={() =>
                    commit({
                      ...data,
                      config: {
                        ...data.config,
                        promoEnabled: !data.config.promoEnabled,
                      },
                    })
                  }
                  className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    data.config.promoEnabled
                      ? "bg-white text-black"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {data.config.promoEnabled ? "ON" : "OFF"}
                </button>
              </div>
              <input
                value={data.config.promoText}
                onChange={(e) =>
                  setData({
                    ...data,
                    config: { ...data.config, promoText: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-sm outline-none"
              />
            </div>

            <div className="rounded-2xl bg-[#121212] border border-white/12 p-6 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Custom Gym Logo (/images/logo.png or upload)
                </label>
                <div className="flex gap-2">
                  <input
                    value={data.config.logoUrl}
                    onChange={(e) =>
                      setData({
                        ...data,
                        config: { ...data.config, logoUrl: e.target.value },
                      })
                    }
                    className="flex-1 rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs outline-none"
                  />
                  <label className="rounded-xl bg-white text-black px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" /> Upload
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          uploadImg(f, (logoUrl) =>
                            commit({
                              ...data,
                              config: { ...data.config, logoUrl },
                            })
                          );
                      }}
                    />
                  </label>
                </div>
              </div>

              {(
                [
                  ["Gym Name", "name"],
                  ["Hero Line 1", "heroLine1"],
                  ["Hero Line 2", "heroLine2"],
                  ["Hero Line 3", "heroLine3"],
                  ["WhatsApp (with 91)", "whatsappNumber"],
                  ["Display Phone", "displayPhone"],
                  ["Instagram Handle", "instagramHandle"],
                  ["Instagram URL", "instagramUrl"],
                  ["Full Address", "fullAddress"],
                  ["Google Review Link", "googleReviewWriteUrl"],
                ] as const
              ).map(([label, key]) => (
                <div key={key}>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                    {label}
                  </label>
                  <input
                    value={String(data.config[key])}
                    onChange={(e) =>
                      setData({
                        ...data,
                        config: { ...data.config, [key]: e.target.value },
                      })
                    }
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-xs outline-none focus:border-white"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Site Settings
            </button>
          </div>
        )}

        {/* COACH */}
        {tab === "coach" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/12 p-5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                Trainer Name
              </label>
              <input
                value={data.trainerName}
                onChange={(e) =>
                  setData({ ...data, trainerName: e.target.value })
                }
                className="w-full rounded-xl bg-[#070707] border border-white/15 px-3.5 py-2.5 text-sm outline-none"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {data.trainerCards.map((card, i) => (
                <div
                  key={card.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 p-4 space-y-3"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-44 object-cover grayscale rounded-xl"
                  />
                  <label className="w-full rounded-xl border border-white/20 py-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-white hover:text-black">
                    <Upload className="w-3.5 h-3.5" /> Upload Card {i + 1} Photo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          uploadImg(f, (image) => {
                            const trainerCards = [...data.trainerCards];
                            trainerCards[i] = { ...card, image };
                            commit({ ...data, trainerCards });
                          });
                      }}
                    />
                  </label>
                  <input
                    value={card.title}
                    onChange={(e) => {
                      const trainerCards = [...data.trainerCards];
                      trainerCards[i] = { ...card, title: e.target.value };
                      setData({ ...data, trainerCards });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold outline-none"
                  />
                  <input
                    value={card.role}
                    onChange={(e) => {
                      const trainerCards = [...data.trainerCards];
                      trainerCards[i] = { ...card, role: e.target.value };
                      setData({ ...data, trainerCards });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs outline-none"
                  />
                  <textarea
                    rows={3}
                    value={card.bio}
                    onChange={(e) => {
                      const trainerCards = [...data.trainerCards];
                      trainerCards[i] = { ...card, bio: e.target.value };
                      setData({ ...data, trainerCards });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs outline-none"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => commit(data, "Coach cards saved!")}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Coach Section
            </button>
          </div>
        )}

        {/* TRANSFORMATIONS */}
        {tab === "results" && (
          <div className="space-y-5">
            <button
              onClick={() => {
                const next: TransformationItem = {
                  id: `tr-${Date.now()}`,
                  name: "Member Name",
                  duration: "12 Weeks",
                  result: "Fat loss & strength gain",
                  beforeImage: data.transformations[0]?.beforeImage || "",
                  afterImage: data.transformations[0]?.afterImage || "",
                };
                commit({
                  ...data,
                  transformations: [next, ...data.transformations],
                });
              }}
              className="rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Transformation
            </button>
            <div className="space-y-4">
              {data.transformations.map((tr, i) => (
                <div
                  key={tr.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 p-5 grid md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-5 grid grid-cols-2 gap-3">
                    {(["beforeImage", "afterImage"] as const).map((k) => (
                      <div key={k}>
                        <img
                          src={tr[k]}
                          alt={k}
                          className="w-full h-32 object-cover grayscale rounded-xl mb-2"
                        />
                        <label className="w-full rounded-lg border border-white/20 py-1.5 text-[11px] flex items-center justify-center gap-1 cursor-pointer">
                          <Upload className="w-3 h-3" />{" "}
                          {k === "beforeImage" ? "Before" : "After"}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f)
                                uploadImg(f, (url) => {
                                  const transformations = [
                                    ...data.transformations,
                                  ];
                                  transformations[i] = { ...tr, [k]: url };
                                  commit({ ...data, transformations });
                                });
                            }}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="flex gap-2">
                      <input
                        value={tr.name}
                        onChange={(e) => {
                          const transformations = [...data.transformations];
                          transformations[i] = { ...tr, name: e.target.value };
                          setData({ ...data, transformations });
                        }}
                        className="flex-1 rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold outline-none"
                      />
                      <button
                        onClick={() =>
                          commit({
                            ...data,
                            transformations: data.transformations.filter(
                              (x) => x.id !== tr.id
                            ),
                          })
                        }
                        className="p-2 border border-white/15 rounded-xl text-zinc-400 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      value={tr.duration}
                      onChange={(e) => {
                        const transformations = [...data.transformations];
                        transformations[i] = { ...tr, duration: e.target.value };
                        setData({ ...data, transformations });
                      }}
                      className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs outline-none"
                    />
                    <input
                      value={tr.result}
                      onChange={(e) => {
                        const transformations = [...data.transformations];
                        transformations[i] = { ...tr, result: e.target.value };
                        setData({ ...data, transformations });
                      }}
                      className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Transformations
            </button>
          </div>
        )}

        {/* PLANS */}
        {tab === "plans" && (
          <div className="space-y-5">
            <div className="grid md:grid-cols-3 gap-4">
              {data.plans.map((plan, i) => (
                <div
                  key={plan.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 p-5 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold">{plan.name}</span>
                    <button
                      onClick={() =>
                        commit({
                          ...data,
                          plans: data.plans.map((p) => ({
                            ...p,
                            featured: p.id === plan.id,
                          })),
                        })
                      }
                      className={`text-[10px] rounded-full px-2.5 py-1 font-bold cursor-pointer ${
                        plan.featured
                          ? "bg-white text-black"
                          : "border border-white/20 text-zinc-400"
                      }`}
                    >
                      {plan.featured ? "Featured ★" : "Highlight"}
                    </button>
                  </div>
                  <input
                    value={plan.tag}
                    onChange={(e) => {
                      const plans = [...data.plans];
                      plans[i] = { ...plan, tag: e.target.value };
                      setData({ ...data, plans });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={plan.monthlyPrice}
                      onChange={(e) => {
                        const plans = [...data.plans];
                        plans[i] = { ...plan, monthlyPrice: e.target.value };
                        setData({ ...data, plans });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                    />
                    <input
                      value={plan.yearlyPrice}
                      onChange={(e) => {
                        const plans = [...data.plans];
                        plans[i] = { ...plan, yearlyPrice: e.target.value };
                        setData({ ...data, plans });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={plan.features.join("\n")}
                    onChange={(e) => {
                      const plans = [...data.plans];
                      plans[i] = {
                        ...plan,
                        features: e.target.value.split("\n"),
                      };
                      setData({ ...data, plans });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => commit(data, "Plans updated!")}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Plans
            </button>
          </div>
        )}

        {/* PROGRAMS */}
        {tab === "programs" && (
          <div className="space-y-4">
            {data.programs.map((p, i) => (
              <div
                key={p.id}
                className="rounded-2xl bg-[#121212] border border-white/12 p-5 grid md:grid-cols-12 gap-4"
              >
                <div className="md:col-span-4 space-y-2">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-36 object-cover grayscale rounded-xl"
                  />
                  <label className="w-full rounded-xl border border-white/20 py-2 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" /> Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          uploadImg(f, (image) => {
                            const programs = [...data.programs];
                            programs[i] = { ...p, image };
                            commit({ ...data, programs });
                          });
                      }}
                    />
                  </label>
                </div>
                <div className="md:col-span-8 space-y-2.5">
                  <input
                    value={p.title}
                    onChange={(e) => {
                      const programs = [...data.programs];
                      programs[i] = { ...p, title: e.target.value };
                      setData({ ...data, programs });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-sm font-bold"
                  />
                  <textarea
                    rows={2}
                    value={p.description}
                    onChange={(e) => {
                      const programs = [...data.programs];
                      programs[i] = { ...p, description: e.target.value };
                      setData({ ...data, programs });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={3}
                    value={p.highlights.join("\n")}
                    onChange={(e) => {
                      const programs = [...data.programs];
                      programs[i] = {
                        ...p,
                        highlights: e.target.value.split("\n"),
                      };
                      setData({ ...data, programs });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            ))}
            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Programs
            </button>
          </div>
        )}

        {/* GALLERY */}
        {tab === "gallery" && (
          <div className="space-y-5">
            <label className="rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" /> Upload Photo to Gallery
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f)
                    uploadImg(f, (src) => {
                      const item: GalleryPhoto = {
                        id: `g-${Date.now()}`,
                        title: "Inside FT Fitness",
                        caption: "Uploaded from Admin",
                        src,
                        size: "normal",
                      };
                      commit({ ...data, gallery: [item, ...data.gallery] });
                    });
                }}
              />
            </label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.gallery.map((g, i) => (
                <div
                  key={g.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 overflow-hidden"
                >
                  <div className="relative h-40">
                    <img
                      src={g.src}
                      alt={g.title}
                      className="w-full h-full object-cover grayscale"
                    />
                    <button
                      onClick={() =>
                        commit({
                          ...data,
                          gallery: data.gallery.filter((x) => x.id !== g.id),
                        })
                      }
                      className="absolute top-2 right-2 p-2 rounded-full bg-black/80 hover:bg-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-3 space-y-2">
                    <input
                      value={g.title}
                      onChange={(e) => {
                        const gallery = [...data.gallery];
                        gallery[i] = { ...g, title: e.target.value };
                        setData({ ...data, gallery });
                      }}
                      className="w-full rounded-lg bg-[#070707] border border-white/15 px-3 py-1.5 text-xs font-bold"
                    />
                    <select
                      value={g.size}
                      onChange={(e) => {
                        const gallery = [...data.gallery];
                        gallery[i] = {
                          ...g,
                          size: e.target.value as GalleryPhoto["size"],
                        };
                        setData({ ...data, gallery });
                      }}
                      className="w-full rounded-lg bg-[#070707] border border-white/15 px-3 py-1.5 text-xs"
                    >
                      <option value="normal">Normal Tile</option>
                      <option value="wide">Wide Tile</option>
                      <option value="large">Large Tile</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Gallery
            </button>
          </div>
        )}

        {/* VIDEO REELS */}
        {tab === "reels" && (
          <div className="space-y-4">
            {data.videoReels.map((r, i) => (
              <div
                key={r.id}
                className="rounded-2xl bg-[#121212] border border-white/12 p-5 grid sm:grid-cols-12 gap-4"
              >
                <div className="sm:col-span-3 space-y-2">
                  <img
                    src={r.thumbnail}
                    alt={r.title}
                    className="w-full h-36 object-cover grayscale rounded-xl"
                  />
                  <label className="w-full rounded-lg border border-white/20 py-1.5 text-[11px] flex items-center justify-center gap-1 cursor-pointer">
                    <Upload className="w-3 h-3" /> Cover
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          uploadImg(f, (thumbnail) => {
                            const videoReels = [...data.videoReels];
                            videoReels[i] = { ...r, thumbnail };
                            commit({ ...data, videoReels });
                          });
                      }}
                    />
                  </label>
                </div>
                <div className="sm:col-span-9 space-y-2.5">
                  <input
                    value={r.title}
                    onChange={(e) => {
                      const videoReels = [...data.videoReels];
                      videoReels[i] = { ...r, title: e.target.value };
                      setData({ ...data, videoReels });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                  />
                  <input
                    value={r.caption}
                    onChange={(e) => {
                      const videoReels = [...data.videoReels];
                      videoReels[i] = { ...r, caption: e.target.value };
                      setData({ ...data, videoReels });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                  <input
                    value={r.videoUrl}
                    onChange={(e) => {
                      const videoReels = [...data.videoReels];
                      videoReels[i] = { ...r, videoUrl: e.target.value };
                      setData({ ...data, videoReels });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            ))}
            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Reels
            </button>
          </div>
        )}

        {/* FAQS */}
        {tab === "faq" && (
          <div className="space-y-4">
            <button
              onClick={() =>
                commit({
                  ...data,
                  faqs: [
                    ...data.faqs,
                    {
                      id: `f-${Date.now()}`,
                      question: "New Question?",
                      answer: "Write answer here.",
                    },
                  ],
                })
              }
              className="rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
            {data.faqs.map((faq, i) => (
              <div
                key={faq.id}
                className="rounded-2xl bg-[#121212] border border-white/12 p-5 space-y-2.5"
              >
                <div className="flex gap-2">
                  <input
                    value={faq.question}
                    onChange={(e) => {
                      const faqs = [...data.faqs];
                      faqs[i] = { ...faq, question: e.target.value };
                      setData({ ...data, faqs });
                    }}
                    className="flex-1 rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                  />
                  <button
                    onClick={() =>
                      commit({
                        ...data,
                        faqs: data.faqs.filter((x) => x.id !== faq.id),
                      })
                    }
                    className="p-2 border border-white/15 rounded-xl text-zinc-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const faqs = [...data.faqs];
                    faqs[i] = { ...faq, answer: e.target.value };
                    setData({ ...data, faqs });
                  }}
                  className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                />
              </div>
            ))}
            <button
              onClick={() => commit(data)}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save FAQs
            </button>
          </div>
        )}

        {/* REVIEWS */}
        {tab === "reviews" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#121212] border border-white/15 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
                    <GoogleIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold">Live Google Reviews Sync</h3>
                    <p className="text-xs text-zinc-400">
                      Set <code>GOOGLE_PLACES_API_KEY</code> in .env.local +
                      Google Place ID below.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleGoogleSync}
                  disabled={syncing}
                  className="rounded-full bg-white text-black px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`}
                  />
                  {syncing ? "Syncing..." : "Sync Now"}
                </button>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                <input
                  value={data.config.googlePlaceId}
                  onChange={(e) =>
                    setData({
                      ...data,
                      config: { ...data.config, googlePlaceId: e.target.value },
                    })
                  }
                  placeholder="Google Place ID (ChIJ...)"
                  className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  step="0.1"
                  value={data.config.overallRating}
                  onChange={(e) =>
                    setData({
                      ...data,
                      config: {
                        ...data.config,
                        overallRating: Number(e.target.value),
                      },
                    })
                  }
                  className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  value={data.config.totalReviewCount}
                  onChange={(e) =>
                    setData({
                      ...data,
                      config: {
                        ...data.config,
                        totalReviewCount: Number(e.target.value),
                      },
                    })
                  }
                  className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                />
              </div>
              {syncMsg && (
                <p className="text-xs text-zinc-300 bg-white/5 p-3 rounded-xl">
                  {syncMsg}
                </p>
              )}
            </div>

            <button
              onClick={() =>
                commit({
                  ...data,
                  reviews: [
                    {
                      id: `r-${Date.now()}`,
                      author: "Member Name",
                      rating: 5,
                      title: "Great Gym!",
                      text: "Paste real Google review here.",
                      relativeTime: "Recent",
                      source: "Google",
                      verified: true,
                    },
                    ...data.reviews,
                  ],
                })
              }
              className="rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Review
            </button>

            <div className="space-y-3">
              {data.reviews.map((rev, i) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-[#121212] border border-white/12 p-4 space-y-2.5"
                >
                  <div className="grid sm:grid-cols-4 gap-2">
                    <input
                      value={rev.author}
                      onChange={(e) => {
                        const reviews = [...data.reviews];
                        reviews[i] = { ...rev, author: e.target.value };
                        setData({ ...data, reviews });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs font-bold"
                    />
                    <input
                      value={rev.title}
                      onChange={(e) => {
                        const reviews = [...data.reviews];
                        reviews[i] = { ...rev, title: e.target.value };
                        setData({ ...data, reviews });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                    />
                    <select
                      value={rev.source}
                      onChange={(e) => {
                        const reviews = [...data.reviews];
                        reviews[i] = {
                          ...rev,
                          source: e.target.value as ReviewItem["source"],
                        };
                        setData({ ...data, reviews });
                      }}
                      className="rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                    >
                      <option>Google</option>
                      <option>Justdial</option>
                    </select>
                    <button
                      onClick={() =>
                        commit({
                          ...data,
                          reviews: data.reviews.filter((x) => x.id !== rev.id),
                        })
                      }
                      className="rounded-xl border border-white/15 py-2 text-xs text-zinc-400 hover:text-red-400 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={rev.text}
                    onChange={(e) => {
                      const reviews = [...data.reviews];
                      reviews[i] = { ...rev, text: e.target.value };
                      setData({ ...data, reviews });
                    }}
                    className="w-full rounded-xl bg-[#070707] border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => commit(data, "Reviews saved!")}
              className="rounded-full bg-white text-black px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Reviews
            </button>
          </div>
        )}
      </main>
    </div>
  );
}