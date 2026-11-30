import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, icon, endAdornment, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full min-w-0">
        {icon && (
          <div className="absolute left-3.5 sm:left-4 flex items-center pointer-events-none text-[#746F66]">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "glass-input w-full h-11 sm:h-12 rounded-xl text-xs sm:text-sm placeholder:text-[#746F66] placeholder:text-xs sm:placeholder:text-sm focus:outline-none transition-all duration-200",
            icon ? "pl-9 sm:pl-11" : "pl-3.5 sm:pl-4",
            endAdornment ? "pr-10 sm:pr-12" : "pr-3.5 sm:pr-4",
            className
          )}
          ref={ref}
          {...props}
        />
        {endAdornment && (
          <div className="absolute right-2.5 sm:right-3 flex items-center">
            {endAdornment}
          </div>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
