import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full text-xs font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 select-none backdrop-blur-sm",
  {
    variants: {
      variant: {
        default:
          "bg-gray-900 text-white shadow-lg shadow-gray-900/20 border border-gray-800/20 hover:bg-gray-800 hover:shadow-gray-800/30 hover:scale-105 focus:ring-gray-500/50 dark:bg-gray-100 dark:text-gray-900 dark:border-gray-200/20 dark:hover:bg-gray-200 dark:shadow-gray-100/20",
        secondary:
          "bg-gray-100 text-gray-700 shadow-md border border-gray-200/60 hover:bg-gray-200 hover:shadow-lg hover:scale-105 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700/60 dark:hover:bg-gray-700",
        outline: 
          "border-2 border-gray-300 bg-white text-gray-700 shadow-sm hover:border-gray-400 hover:bg-gray-50 hover:scale-105 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-800",
        ghost:
          "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-800 hover:scale-105 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300",
        subtle:
          "bg-gray-50 text-gray-600 border border-gray-200/40 shadow-sm hover:bg-gray-100 hover:text-gray-700 hover:scale-105 dark:bg-gray-900/50 dark:text-gray-400 dark:border-gray-800/40 dark:hover:bg-gray-800/50 dark:hover:text-gray-300",
        minimal:
          "bg-white/80 text-gray-600 border border-gray-200/60 shadow-sm hover:bg-white hover:text-gray-800 hover:scale-105 hover:shadow-md dark:bg-gray-900/80 dark:text-gray-400 dark:border-gray-800/60 dark:hover:bg-gray-900 dark:hover:text-gray-300",
        glass:
          "bg-white/30 text-gray-700 backdrop-blur-md border border-gray-200/40 shadow-lg hover:bg-white/40 hover:scale-105 dark:bg-gray-900/30 dark:text-gray-300 dark:border-gray-700/40 dark:hover:bg-gray-900/40",
        muted:
          "bg-gray-200/60 text-gray-600 border border-gray-300/40 hover:bg-gray-200 hover:text-gray-700 hover:scale-105 dark:bg-gray-800/60 dark:text-gray-400 dark:border-gray-700/40 dark:hover:bg-gray-800 dark:hover:text-gray-300",
        elevated:
          "bg-white text-gray-700 shadow-lg shadow-gray-900/10 border border-gray-200/60 hover:shadow-xl hover:shadow-gray-900/15 hover:scale-105 dark:bg-gray-900 dark:text-gray-300 dark:shadow-gray-100/10 dark:border-gray-800/60 dark:hover:shadow-gray-100/15",
        flat:
          "bg-gray-100/80 text-gray-600 hover:bg-gray-200/80 hover:text-gray-700 hover:scale-105 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-700/80 dark:hover:text-gray-300",
      },
      size: {
        sm: "h-5 px-2.5 text-[10px] min-w-[20px] font-medium",
        default: "h-6 px-3 text-xs min-w-[24px] font-medium",
        lg: "h-7 px-4 text-sm min-w-[28px] font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({ className, variant, size, children, ...props }) {
  return (
    <span 
      className={cn(badgeVariants({ variant, size }), className)} 
      {...props}
    >
      {children}
    </span>
  )
}

export { Badge, badgeVariants }
