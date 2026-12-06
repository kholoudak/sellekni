
function StepCard({ number, title, description }) {
  return (
    <div className="flex min-h-[105px] flex-1 flex-col rounded-xl bg-white p-4">

      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF8248] text-xs font-bold text-white">
        {number}
      </span>

      <h3 className="mt-3 text-sm font-bold text-[#0D1B3A]">
        {title}
      </h3>

      <p className="mt-1 text-[11px] leading-4 text-[#68738A]">
        {description}
      </p>

    </div>
  )
}

export default StepCard
