import * as React from "react"
import { cn } from "@/lib/utils"

const Button = React.forwardRef(({ className = "", asChild = false, href, children, ...props }, ref) => {
  const Comp = href ? "a" : asChild ? "div" : "button"

  return (
    <Comp
      ref={ref}
      {...(href ? { href } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
})

Button.displayName = "Button"

export { Button }
