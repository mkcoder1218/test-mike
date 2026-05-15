import { Plus, Users, Gift, ChevronRight, MessageCircle } from "lucide-react";

export default function EqubManagementScreen() {
  return (
    <div className="flex flex-col h-full bg-white p-4 pt-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-xl font-bold text-emerald-900">Start Equb</h1>
        <div className="flex gap-3">
          <MessageCircle className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      <div className="relative p-6 bg-slate-50 rounded-2xl mb-8 overflow-hidden text-center">
        <div className="relative z-10">
          <h2 className="text-lg font-bold text-slate-800 mb-1">
            Trust Your Savings.
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Start your preferred equb today and grow your wealth safely.
          </p>
          <div className="flex justify-center -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
              >
                <img
                  src={`https://picsum.photos/seed/${i + 20}/32/32`}
                  alt="user"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating "Coins" symbols */}
        <div className="absolute top-2 right-4 w-6 h-6 bg-yellow-400 rounded-full blur-[1px] opacity-20 animate-pulse" />
        <div className="absolute bottom-4 left-6 w-4 h-4 bg-yellow-500 rounded-full blur-[1px] opacity-30 animate-pulse delay-75" />
        <div className="absolute top-10 left-10 w-8 h-8 bg-amber-400 rounded-full blur-[1px] opacity-10 animate-bounce transition-all duration-1000" />

        <div className="absolute top-0 right-0 p-2 opacity-5">
          <Users className="w-24 h-24 text-emerald-900" />
        </div>
      </div>

      <div className="space-y-4">
        <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 transition-all group">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                Join Public Equbs{" "}
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </p>
              <p className="text-[10px] text-slate-500">
                Managed by experts you can trust.
              </p>
            </div>
          </div>
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 transition-all group">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                Join In-Kind Equbs{" "}
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </p>
              <p className="text-[10px] text-slate-500">
                Save for products and services.
              </p>
            </div>
          </div>
        </button>

        <div className="pt-4 mt-4 border-t border-slate-100">
          <button className="w-full flex items-center justify-between p-4 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 transition-all group">
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-900 flex items-center gap-2">
                  Start Private Equb{" "}
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </p>
                <p className="text-[10px] text-emerald-700/70">
                  Invite your circle and start together.
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
