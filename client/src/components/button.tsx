import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps
} from "react-aria-components"
import { ButtonSize } from "../utils/constants"

interface ButtonProps extends AriaButtonProps {
  label?: string
  color?: string
  size?: ButtonSize
  invert?: boolean
  children?: React.ReactNode
}

export const Button = ({
  label,
  color,
  size,
  invert,
  children,
  onClick,
  className,
  ...props
}: ButtonProps) => {
  return (
    <AriaButton
      className={`h-full ${
        invert ? "bg-background-primary" : "bg-background-secondary"
      } flex flex-row items-center ${
        size ?? ButtonSize.MD
      } font-semibold rounded-lg gap-2 cursor-pointer hover:bg-foreground-primary transition-all duration-100 ${className}`}
      onClick={onClick}
      aria-label={label}
      {...props}
    >
      <span
        className={`${color ?? "text-text-primary"} flex items-center gap-2`}
      >
        {children}
        {label}
      </span>
    </AriaButton>
  )
}
