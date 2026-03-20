"use client";

import LogoutModal from "@/components/LogoutModal/LogoutModal";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  MdAccountBalanceWallet,
  MdAdd,
  MdArrowForward,
  MdCallReceived,
  MdCreditCard,
  MdHistory,
  MdHome,
  MdKeyboardArrowDown,
  MdLogout, MdNotifications,
  MdOutlineCategory,
  MdReceipt,
  MdSettings,
  MdSwapHoriz,
  MdTrendingUp,
} from "react-icons/md";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("card");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Transaction");

  // Generate random smooth SVG paths whenever category changes
  const chartPaths = useMemo(() => {
    const randY = () => Math.floor(Math.random() * 160) + 20;
    const makePath = () =>
      `M0,${randY()} C150,${randY()} 300,${randY()} 450,${randY()} C600,${randY()} 750,${randY()} 1000,${randY()}`;
    return { orange: makePath(), white: makePath(), dashed: makePath() };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const sidebarItems = [
    { id: "category", icon: MdOutlineCategory },
    { id: "home", icon: MdHome },
    { id: "card", icon: MdCreditCard },
    { id: "wallet", icon: MdAccountBalanceWallet },
    { id: "settings", icon: MdSettings },
    { id: "logout", icon: MdLogout },
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-10 font-sans overflow-hidden">

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <LogoutModal
          onClose={() => setShowLogoutModal(false)}
          onConfirm={() => { setShowLogoutModal(false); alert('Đã đăng xuất!'); }}
        />
      )}

      {/* Background Image */}
      <div className="fixed inset-0 z-0 text-white/10 flex items-center justify-center font-black text-[20vw] opacity-5 select-none pointer-events-none">DASHBOARD</div>
      <div className="fixed inset-0 z-0">
        <Image
          src="/dashboard-bg.png"
          alt="Dashboard Background"
          fill
          className="object-cover scale-110 blur-sm brightness-50"
          priority
        />
      </div>

      <div className="relative z-10 w-full justify-center flex gap-24 h-full min-h-[850px]">
        {/* Sidebar Structure (Separated) */}
        <div className="hidden lg:flex flex-col items-center py-4 glass rounded-full w-20 border border-white/5 shadow-2xl shrink-0 my-auto">
          <div className="flex flex-col gap-2 w-full px-2">
            {sidebarItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (item.id === "logout") {
                      setShowLogoutModal(true);
                    } else {
                      setActiveTab(item.id);
                    }
                  }}
                  className={`w-full aspect-square flex items-center justify-center rounded-2xl cursor-pointer transition-all duration-300 relative group
                    ${isActive ? "text-white" : "text-white/40 hover:text-white/80"}`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-accent-orange backdrop-blur-md rounded-full border border-white/10 shadow-inner"></div>
                  )}
                  <item.icon className={`w-6 h-6 z-10 ${isActive ? "drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" : ""}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="glass rounded-[40px] shadow-2xl overflow-hidden border border-white/10 p-12">
          <div className="flex flex-row gap-6">
            <div className="">
              {/* Header */}
              <div className="flex flex-col items-start justify-between gap-6 mb-10">
                <h1 className="text-4xl font-bold text-white tracking-tight">My Dashboard</h1>
                <div className="flex justify-between bg-gradient-to-t from-slate-800 to-slate-500 rounded-3xl p-3 w-full">
                  <StatPill label="Total Balance" val="$789,999.56" icon={MdHistory} />
                  <StatPill label="Earnings" val="$998,999.56" icon={MdAccountBalanceWallet} />
                  <StatPill label="Expenses" val="$39,999.67" icon={MdCreditCard} />
                </div>
              </div>

              {/* Main Grid */}
              <div className="gap-8 flex-1">
                {/* Statistic Chart Card */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-white">Statistic</h2>
                    <TransactionDropdown selected={selectedCategory} onSelect={setSelectedCategory} />
                  </div>
                  <div className="glass-card p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <div className="space-y-1 text-white/60">
                        <p className="text-lg font-medium text-white/90">Top Contributor</p>
                        <p className="text-sm">Top half-year Earning and Expenses souce</p>
                      </div>
                      <div className="flex flex-col gap-2 relative z-20">
                        <div className="flex items-center justify-end gap-2 text-xs font-semibold text-white/60">
                          <span>Groceries</span><div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        </div>
                        <div className="flex items-center justify-end gap-2 text-xs font-semibold text-white/60">
                          <span>Invest Corporate</span><div className="w-2 h-2 rounded-full bg-green-400"></div>
                        </div>
                        <div className="flex items-center justify-end gap-2 text-xs font-semibold text-white/60">
                          <span>Hobbies</span><div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        </div>
                      </div>
                    </div>

                    {/* SVG Chart */}
                    <div className="relative flex-1 w-full min-h-[150px] mt-auto">
                      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 1000 200" preserveAspectRatio="none">
                        <line x1="0" y1="200" x2="1000" y2="200" stroke="white" strokeOpacity="0.05" />
                        <path d={chartPaths.orange}
                          fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round"
                          style={{ transition: "d 0.6s ease" }} />
                        <path d={chartPaths.white}
                          fill="none" stroke="white" strokeWidth="4" strokeOpacity="0.4" strokeLinecap="round"
                          style={{ transition: "d 0.6s ease" }} />
                        <path d={chartPaths.dashed}
                          fill="none" stroke="white" strokeWidth="2" strokeOpacity="0.8" strokeDasharray="6,6" strokeLinecap="round"
                          style={{ transition: "d 0.6s ease" }} />
                        <circle cx="450" cy="100" r="6" fill="#f97316" stroke="white" strokeWidth="2" />
                        <foreignObject x="410" y="55" width="80" height="36">
                          <div className="bg-black/80 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] text-white font-bold border border-white/10 text-center">
                            {selectedCategory}
                          </div>
                        </foreignObject>
                      </svg>
                      <div className="absolute -bottom-8 left-0 right-0 flex justify-between text-sm text-white/40 font-medium px-4">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Goals & Business */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                  {/* My Goals */}
                  <div className="relative flex-1">
                    <h2 className="text-xl font-semibold text-white mb-6">My Goals</h2>
                    <div className="glass-card p-[30px] bg-white/5 relative border-white/10">
                      <div className="flex gap-4 justify-between items-center relative z-10">
                        <GoalCard val="60%" label="Travel Abroad" width="60%" />
                        <GoalCard val="89%" label="Real Estate" width="89%" />
                      </div>
                      <button className="absolute -bottom-5 -left-4 w-[42px] h-[42px] rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shadow-lg hover:bg-white hover:scale-105 transition-all outline outline-4 outline-[#ffffff1a] z-20">
                        <MdAdd className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Business */}
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-white mb-6">Business</h2>
                    <div className="glass-card p-4 flex flex-col justify-center">
                      <div className="flex justify-around items-center p-4 gap-3">
                        <p className="text-2xl font-bold text-white mb-1">Target Savings</p>
                        <div className="text-right flex items-center">
                          <span className="text-xs font-bold text-orange-500 bg-orange-500/10 px-2 py-1.5 rounded-md border border-orange-500/20">$1,000,000.00</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 px-2">
                        <div className="flex-1 space-y-3">
                          <p className="text-xl md:text-2xl font-bold text-white tracking-tight">$700,345.98</p>
                          <p className="text-sm text-white/60 font-medium tracking-wide">Total Savings</p>
                          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-accent-orange rounded-full" style={{ width: '65%' }}></div>
                          </div>
                        </div>
                        <div className="w-[72px] h-[72px] rounded-full border-[6px] border-white/5 flex items-center justify-center relative shrink-0">
                          <svg className="absolute inset-[-6px] w-[72px] h-[72px] -rotate-90">
                            <circle cx="36" cy="36" r="33" fill="none" stroke="transparent" strokeWidth="6" />
                            <circle cx="36" cy="36" r="33" fill="none" stroke="#f97316" strokeWidth="6"
                              strokeDasharray="207" strokeDashoffset={207 * (1 - 0.65)} strokeLinecap="round" />
                          </svg>
                          <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-lg">
                            <span className="text-sm font-black text-black">65%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="lg:col-span-4 space-y-8 flex flex-col">
              {/* Profile & Quick Actions */}
              <div className="glass-card p-4 bg-black/10 border-white/5 !rounded-xl">
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 flex items-center justify-center text-white/60 hover:text-white cursor-pointer relative">
                    <MdNotifications className="w-6 h-6" />
                    <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border border-black/20"></div>
                  </div>
                  <div className="w-8 h-8 flex flex-col items-center justify-center gap-1 cursor-pointer group">
                    <div className="w-1 h-1 bg-white/60 group-hover:bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white/60 group-hover:bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white/60 group-hover:bg-white rounded-full"></div>
                  </div>
                </div>

                <div className="text-center relative">
                  <div className="relative inline-block mb-3">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-orange-500 to-pink-500 shadow-xl shadow-orange-500/20">
                      <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl overflow-hidden border-2 border-[#1e1e36]">👩🏾‍🦱</div>
                    </div>
                    <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-[#2d2f3d] border-2 border-[#1e1e36] text-[10px] font-bold text-white/90 px-3 py-[2px] rounded-full whitespace-nowrap shadow-xl">
                      Exclusive Card
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight mt-4">Emmanuella Takureea</h3>
                </div>

                <div className="grid grid-cols-4 gap-2 px-2 mt-4">
                  <QuickAction icon={MdSwapHoriz} label="Transfer" />
                  <QuickAction icon={MdCallReceived} label="Receive" />
                  <QuickAction icon={MdReceipt} label="Bill" />
                  <QuickAction icon={MdTrendingUp} label="Top up" />
                </div>

                {/* Visa Card Stack */}
                <div className="mt-8 relative h-[170px] group cursor-pointer select-none">
                  <div className="absolute inset-x-6 top-2 h-full rounded-[24px] bg-gradient-to-br from-slate-500/60 to-slate-700/60 border border-white/10 shadow-lg group-hover:-translate-y-1 transition-transform duration-500 backdrop-blur-sm" />
                  <div className="absolute inset-x-3 top-1 h-full rounded-[26px] bg-gradient-to-br from-orange-300/70 to-orange-600/70 border border-white/10 shadow-xl group-hover:-translate-y-2 transition-transform duration-500 backdrop-blur-sm" />
                  <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#ffd54f] via-[#ff9800] to-[#f44336] p-6 shadow-2xl shadow-orange-500/30 group-hover:-translate-y-3 transition-transform duration-500 overflow-hidden">
                    <div className="absolute top-0 right-0 p-5">
                      <span className="text-white text-2xl font-black italic tracking-tighter opacity-90 drop-shadow-md">Visa</span>
                    </div>
                    <div className="h-full flex flex-col justify-end">
                      <p className="text-white/90 font-bold text-base mb-2 tracking-wide drop-shadow-md">Oluwakemi</p>
                      <div className="flex justify-between items-end">
                        <div className="space-y-0.5">
                          <p className="text-white/70 text-[9px] uppercase font-bold tracking-widest">Expires</p>
                          <p className="text-white font-bold text-sm tracking-widest drop-shadow-md">09/27</p>
                        </div>
                        <div className="text-right space-y-0.5">
                          <p className="text-white/70 text-[9px] uppercase font-bold tracking-widest">Total Balance</p>
                          <p className="text-white text-2xl leading-none font-black drop-shadow-md tracking-tight">$74,330</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-white/10 opacity-60 mix-blend-overlay pointer-events-none" />
                    <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-red-500/30 rounded-full blur-3xl pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Transactions */}
              <div>
                <h2 className="text-xl font-semibold text-white mb-6">Month Transaction</h2>
                <div className="glass-card p-3 flex flex-col flex-1">
                  <div className="space-y-4 flex-1">
                    <TransactionItem user="👨🏾" name="Akeem Jamiu" date="15.01.2024" time="13:30PM" amount="2,000.99" type="January Salary" />
                  </div>
                  <div className="flex fle-row justify-between items-center">
                    <div className="text-[11px] text-white/40 font-medium mt-0.5">
                      15.01.2024 13:30PM
                    </div>
                    <div className="inline-block px-3 py-1 bg-orange-500 border-orange-500/20 rounded-xl text-sm text-white truncate shadow-inner">
                      2,000.99
                    </div>
                  </div>
                </div>
                <div className="mt-4 bg-white/5 rounded-3xl w-full flex items-center justify-between p-2 pl-6 cursor-pointer hover:bg-white/10 transition-colors border border-white/5 group">
                  <span className="text-white/80 font-medium group-hover:text-white transition-colors text-sm">See all transactions</span>
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                    <MdArrowForward className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function TransactionDropdown({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (cat: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const categories = [
    "All Transaction",
    "Groceries",
    "Invest Corporate",
    "Hobbies",
    "Travel",
    "Bills & Utilities",
  ];

  return (
    <div className="relative" onBlur={() => setOpen(false)} tabIndex={-1}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-4 py-2 glass rounded-full text-sm text-white/80 border border-white/5 flex items-center gap-2 cursor-pointer hover:bg-white/10 transition-all focus:outline-none"
      >
        {selected}
        <MdKeyboardArrowDown className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 z-50 rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-xl bg-black/50">
          {categories.map((cat) => (
            <button
              key={cat}
              onMouseDown={() => { onSelect(cat); setOpen(false); }}
              className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors flex items-center gap-3
                ${selected === cat ? "bg-accent-orange/20 text-orange-400" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${selected === cat ? "bg-accent-orange shadow-[0_0_6px_#f97316]" : ""}`} />
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StatPill({ label, val, icon: IconComponent }: { label: string; val: string; icon: React.ElementType }) {
  return (
    <div className="px-5 py-3 flex items-center gap-4 transition-all cursor-default min-w-[200px]">
      <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-white/80 shadow-inner">
        <IconComponent className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-lg font-bold text-white tracking-tight leading-none">{val}</p>
      </div>
    </div>
  );
}

function GoalCard({ val, label, width }: { val: string; label: string; width: string }) {
  return (
    <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl flex flex-col items-center justify-center py-5 px-2 gap-2 shadow-lg hover:bg-white/15 transition-colors">
      <span className="text-2xl font-medium text-white tracking-wide">{val}</span>
      <div className="w-16 h-1.5 bg-black/60 rounded-full overflow-hidden my-1 shadow-inner relative">
        <div className="absolute top-0 left-0 h-full bg-accent-orange rounded-full" style={{ width }}></div>
      </div>
      <span className="text-[10px] sm:text-xs font-semibold text-white/70 tracking-wide text-center mt-1">{label}</span>
    </div>
  );
}

function QuickAction({ icon: IconComponent, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer">
      <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center text-white group-hover:bg-white/10 shadow-inner transition-all transform group-hover:-translate-y-1">
        <IconComponent className="w-6 h-6" />
      </div>
      <span className="text-[11px] text-white/60 font-medium group-hover:text-white transition-colors">{label}</span>
    </div>
  );
}

function TransactionItem({ user, name, date, time, amount, type }: {
  user: string; name: string; date: string; time: string; amount: string; type: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 hover:bg-white/5 rounded-2xl transition-colors group cursor-pointer">
      <div className="flex items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-[#1e1e36] flex items-center justify-center text-2xl shadow-xl ring-2 ring-transparent group-hover:ring-orange-500/20 transition-all shrink-0">
          {user}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm truncate">{name}</h4>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[11px] font-bold text-white/60 mb-1 tracking-wide">{type}</p>
      </div>
    </div>
  );
}
