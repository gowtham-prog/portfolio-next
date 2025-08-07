import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full text-xs font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-blue-500 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-600 hover:shadow-blue-500/40 focus:ring-blue-500/50",
        secondary:
          "bg-gray-100 text-gray-800 shadow-md hover:bg-gray-200 hover:shadow-lg dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700",
        success:
          "bg-green-500 text-white shadow-lg shadow-green-500/25 hover:bg-green-600 hover:shadow-green-500/40 focus:ring-green-500/50",
        warning:
          "bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 hover:shadow-orange-500/40 focus:ring-orange-500/50",
        destructive:
          "bg-red-500 text-white shadow-lg shadow-red-500/25 hover:bg-red-600 hover:shadow-red-500/40 focus:ring-red-500/50",
        info:
          "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25 hover:bg-cyan-600 hover:shadow-cyan-500/40 focus:ring-cyan-500/50",
        purple:
          "bg-purple-500 text-white shadow-lg shadow-purple-500/25 hover:bg-purple-600 hover:shadow-purple-500/40 focus:ring-purple-500/50",
        outline: 
          "border-2 border-gray-300 bg-white text-gray-700 shadow-sm hover:border-gray-400 hover:shadow-md dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-500",
        glass:
          "bg-white/20 text-gray-800 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/30 dark:bg-black/20 dark:text-gray-200 dark:border-white/20 dark:hover:bg-black/30",
      },
      size: {
        sm: "h-5 px-2 text-[10px] min-w-[20px]",
        default: "h-6 px-3 text-xs min-w-[24px]",
        lg: "h-8 px-4 text-sm min-w-[32px]",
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
