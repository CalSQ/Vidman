import { Input, TextField } from "react-aria-components"
import { Button } from "./button"
import { ButtonSize } from "../utils/constants"
import { FaAngleRight } from "react-icons/fa"
import { InputHTMLAttributes, forwardRef } from "react"

interface TextboxProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string
  onSubmitInput?: () => void
}

export const Textbox = forwardRef<HTMLInputElement, TextboxProps>(
  ({ placeholder, onSubmitInput, className, ...props }, ref) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && onSubmitInput) {
        onSubmitInput()
      }
    }

    return (
      <TextField
        className={`custom-textfield w-full h-full bg-background-secondary flex flex-row items-center font-semibold text-sm rounded-lg ${className}`}
        aria-label="textbox"
      >
        <Input
          ref={ref}
          placeholder={placeholder}
          className="w-full outline-none p-4"
          onKeyDown={handleKeyDown}
          aria-label={placeholder}
          {...props}
        />
        <Button size={ButtonSize.MD} onClick={onSubmitInput}>
          <FaAngleRight />
        </Button>
      </TextField>
    )
  }
)
