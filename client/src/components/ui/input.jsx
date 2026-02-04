import * as React from "react"
import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border-2 border-slate-200 bg-white/50 px-4 py-3 text-base file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-500/20 focus-visible:border-fuchsia-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 shadow-sm hover:border-slate-300",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
