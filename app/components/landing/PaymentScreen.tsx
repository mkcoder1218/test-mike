import { ArrowLeft, CreditCard, Landmark, Wallet } from "lucide-react";

export default function PaymentScreen() {
  const paymentMethods = [
    {
      name: "Telebirr",
      icon: <Landmark className="w-5 h-5 text-blue-600" />,
      color: "bg-blue-50",
    },
    {
      name: "Birr",
      icon: <Landmark className="w-5 h-5 text-purple-600" />,
      color: "bg-purple-50",
    },
    {
      name: "Kacha",
      icon: <Landmark className="w-5 h-5 text-orange-600" />,
      color: "bg-orange-50",
    },
    {
      name: "M-Pesa",
      icon: <Wallet className="w-5 h-5 text-green-600" />,
      color: "bg-green-50",
    },
    {
      name: "Chapa",
      icon: <CreditCard className="w-5 h-5 text-red-600" />,
      color: "bg-red-50",
    },
    {
      name: "Santim Pay",
      icon: <CreditCard className="w-5 h-5 text-teal-600" />,
      color: "bg-teal-50",
    },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 p-4 pt-10">
      <div className="flex items-center gap-3 mb-6">
        <ArrowLeft className="w-5 h-5 text-slate-600" />
        <h2 className="font-semibold text-slate-800">Payment</h2>
      </div>

      <div className="bg-emerald-900 text-white p-5 rounded-2xl mb-6 shadow-lg shadow-emerald-900/20">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-emerald-200 text-xs mb-1">Name of Equb</p>
            <p className="font-medium text-sm">Monthly Savings</p>
          </div>
          <span className="bg-emerald-700/50 text-emerald-100 text-[10px] px-2 py-1 rounded-full border border-emerald-500/30 uppercase tracking-wider">
            Public
          </span>
        </div>

        <div className="mb-6">
          <p className="text-emerald-200 text-xs mb-1">Now Paying</p>
          <p className="text-2xl font-bold tracking-tight">3,000 Br</p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-emerald-500/30 pt-4">
          <div>
            <p className="text-emerald-300 text-[10px] uppercase">Total Paid</p>
            <p className="font-semibold">3,000 Br</p>
          </div>
          <div>
            <p className="text-emerald-300 text-[10px] uppercase">Remaining</p>
            <p className="font-semibold">12,000 Br</p>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-slate-700 mb-4">
        Select Payment Method
      </h3>
      <div className="grid grid-cols-2 gap-3 pb-8">
        {paymentMethods.map((method) => (
          <div
            key={method.name}
            className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center gap-2 hover:border-emerald-500 transition-colors cursor-pointer"
          >
            <div className={`p-2 rounded-lg ${method.color}`}>
              {method.icon}
            </div>
            <p className="text-[11px] font-medium text-slate-700">
              {method.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
