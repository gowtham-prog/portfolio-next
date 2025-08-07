import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full text-xs font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 select-none backdrop-blur-sm border",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border-blue-400/20 hover:shadow-blue-500/40 hover:scale-105 focus:ring-blue-500/50",
        secondary:
          "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 shadow-md border-gray-200/50 hover:from-gray-200 hover:to-gray-300 hover:scale-105 dark:from-gray-800 dark:to-gray-700 dark:text-gray-200 dark:border-gray-700/50",
        success:
          "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25 border-green-400/20 hover:shadow-green-500/40 hover:scale-105 focus:ring-green-500/50",
        warning:
          "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25 border-orange-400/20 hover:shadow-orange-500/40 hover:scale-105 focus:ring-orange-500/50",
        destructive:
          "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/25 border-red-400/20 hover:shadow-red-500/40 hover:scale-105 focus:ring-red-500/50",
        info:
          "bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/25 border-cyan-400/20 hover:shadow-cyan-500/40 hover:scale-105 focus:ring-cyan-500/50",
        purple:
          "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25 border-purple-400/20 hover:shadow-purple-500/40 hover:scale-105 focus:ring-purple-500/50",
        outline: 
          "border-2 border-gray-300/60 bg-white/80 text-gray-700 shadow-sm hover:border-gray-400/80 hover:bg-white hover:scale-105 dark:border-gray-600/60 dark:bg-gray-900/80 dark:text-gray-300 dark:hover:border-gray-500/80 dark:hover:bg-gray-900",
        glass:
          "bg-white/30 text-gray-800 backdrop-blur-md border-white/40 shadow-lg hover:bg-white/40 hover:scale-105 dark:bg-black/30 dark:text-gray-200 dark:border-white/20 dark:hover:bg-black/40",
        minimal:
          "bg-gray-50/80 text-gray-600 border-gray-200/60 shadow-sm hover:bg-gray-100/80 hover:text-gray-800 hover:scale-105 dark:bg-gray-900/80 dark:text-gray-400 dark:border-gray-800/60 dark:hover:bg-gray-800/80 dark:hover:text-gray-300",
        dot:
          "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/20 border-blue-400/20 hover:shadow-purple-500/30 hover:scale-105 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700",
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
