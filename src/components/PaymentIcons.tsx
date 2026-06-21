export default function PaymentIcons() {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* VISA */}
      <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-[#1A1F71] text-white text-xs font-bold tracking-wider border border-white/10 h-6">
        VISA
      </span>
      {/* Mastercard */}
      <span className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded bg-[#252525] border border-white/10 h-6">
        <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
        <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] inline-block -ml-1.5" />
      </span>
      {/* Apple Pay */}
      <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-black text-white text-[10px] font-medium border border-white/20 h-6 whitespace-nowrap">
         Pay
      </span>
      {/* Google Pay */}
      <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-white text-[#3C4043] text-[10px] font-bold border border-white/10 h-6 whitespace-nowrap">
        G Pay
      </span>
    </div>
  )
}
