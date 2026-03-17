import { ButtonHTMLAttributes, forwardRef } from "react"
import { twMerge } from "tailwind-merge"
import { motion } from "framer-motion"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass"
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  fullWidth?: boolean
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ 
  children, 
  variant = "primary", 
  size = "md", 
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props 
}, ref) => {
  const baseStyles = `
    inline-flex items-center justify-center
    rounded-full font-medium
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black
    disabled:opacity-60 disabled:cursor-not-allowed
    transform hover:-translate-y-0.5 active:translate-y-0
  `
  
  const variants = {
    primary: `
      bg-gradient-to-r from-red-500 to-red-600
      hover:from-red-600 hover:to-red-700
      text-white
      shadow-lg shadow-red-500/30 hover:shadow-red-600/40
      focus:ring-red-500
    `,
    secondary: `
      bg-gradient-to-r from-green-500 to-green-600
      hover:from-green-600 hover:to-green-700
      text-white
      shadow-lg shadow-green-500/30 hover:shadow-green-600/40
      focus:ring-green-500
    `,
    outline: `
      border-2 border-red-500
      text-red-500
      hover:bg-red-500 hover:text-white
      focus:ring-red-500
      shadow-lg shadow-transparent hover:shadow-red-500/30
    `,
    ghost: `
      text-white
      hover:bg-white/10
      focus:ring-white
    `,
    glass: `
      backdrop-filter backdrop-blur-lg
      bg-white/10 hover:bg-white/20
      border border-white/20
      text-white
      shadow-lg shadow-black/20
      focus:ring-white
    `
  }

  const sizes = {
    xs: "px-2.5 py-1.5 text-xs",
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  }

  const iconSizes = {
    xs: "h-3 w-3",
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
    xl: "h-7 w-7"
  }

  return (
    <motion.button 
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={twMerge(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <svg 
            className={twMerge(
              "animate-spin -ml-1 mr-3",
              iconSizes[size]
            )}
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Processing...
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          {leftIcon && (
            <span className={iconSizes[size]}>
              {leftIcon}
            </span>
          )}
          {children}
          {rightIcon && (
            <span className={iconSizes[size]}>
              {rightIcon}
            </span>
          )}
        </div>
      )}
    </motion.button>
  )
})

Button.displayName = "Button"

export default Button