import { User, Wallet, Star, LayoutGrid, ChevronRight } from "lucide-react";

export default function AccountScreen() {
  return (
    <div className="flex flex-col h-full bg-slate-50 p-4 pt-10 pb-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-xl font-bold text-slate-800">Account</h1>
        <LayoutGrid className="w-5 h-5 text-slate-400" />
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center border-2 border-emerald-500 shadow-sm">
          <User className="w-7 h-7 text-emerald-700" />
        </div>
        <div>
          <h2 className="font-bold text-slate-800">Daniel T.</h2>
          <div className="flex items-center gap-2">
            <p className="text-xs text-slate-500">+251 911 22 33 44</p>
            <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded-full border border-emerald-200">
              Verified
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Level 2
            </span>
          </div>
          <p className="text-2xl font-bold text-slate-800">2</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-tighter font-medium">
            Active Equbs
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
            <span className="text-[9px] text-slate-400">Next level at 50</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">28</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-tighter font-medium">
            Equb Score
          </p>
        </div>
      </div>

      <div className="bg-emerald-900 rounded-2xl p-4 text-white shadow-lg overflow-hidden relative mb-8">
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <p className="text-xs text-emerald-200">My Wallet</p>
            <button className="text-[10px] text-emerald-300 flex items-center gap-0.5 border border-emerald-700 rounded-full px-2 py-1 bg-emerald-800/50">
              View <ChevronRight className="w-2.5 h-2.5" />
            </button>
          </div>
          <p className="text-lg font-medium tracking-wide mb-1 opacity-60 italic">
            codemk12184
          </p>
          <div className="flex justify-between items-end">
            <div className="flex -space-x-1">
              <div className="w-6 h-6 rounded-full bg-emerald-500/30 border border-emerald-500/50" />
              <div className="w-6 h-6 rounded-full bg-emerald-500/50 border border-emerald-500/70" />
            </div>
            <LandmarkIcon />
          </div>
        </div>
        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-800/30 rounded-full" />
      </div>

      <div className="space-y-3">
        <p className="text-[10px] font-bold text-slate-400 uppercase px-1">
          Settings
        </p>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 border-b border-slate-100 last:border-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                <User className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-slate-700">
                Profile Settings
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                <Wallet className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-slate-700">
                Bank Accounts
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>
    </div>
  );
}

function LandmarkIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-400"
    >
      <line x1="2" y1="20" x2="22" y2="20"></line>
      <polyline points="10 20 10 12 14 12 14 20"></polyline>
      <path d="M18 20V10L12 4L6 10V20"></path>
    </svg>
  );
}
