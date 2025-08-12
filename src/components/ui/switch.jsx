import * as React from "react"
import { cn } from "../../lib/utils"

const Switch = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      type="checkbox"
      className={cn(
        "peer h-6 w-11 appearance-none rounded-full border border-zinc-300 bg-zinc-200 transition-colors checked:bg-amber-600 checked:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-800",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Switch.displayName = "Switch"

export { Switch }
