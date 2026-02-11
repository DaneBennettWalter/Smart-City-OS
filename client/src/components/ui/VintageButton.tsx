import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface VintageButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const VintageButton = forwardRef<HTMLButtonElement, VintageButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "font-heading-main uppercase tracking-widest transition-all duration-300 relative overflow-hidden group active:translate-y-0.5",
          // Base styles for sizing
          size === "sm" && "px-4 py-2 text-sm",
          size === "md" && "px-8 py-3 text-lg",
          size === "lg" && "px-10 py-4 text-xl md:text-2xl",
          
          // Variants
          variant === "primary" && 
            "bg-tex-clay text-tex-cream hover:bg-tex-sunset shadow-[4px_4px_0px_0px_rgba(92,74,58,1)] hover:shadow-[2px_2px_0px_0px_rgba(92,74,58,1)] hover:translate-x-[2px] hover:translate-y-[2px]",
          
          variant === "secondary" && 
            "bg-tex-oak text-tex-cream hover:bg-tex-oak/90 shadow-[4px_4px_0px_0px_#C47F5C] hover:shadow-[2px_2px_0px_0px_#C47F5C] hover:translate-x-[2px] hover:translate-y-[2px]",
            
          variant === "outline" && 
            "bg-transparent border-2 border-tex-oak text-tex-oak hover:bg-tex-oak hover:text-tex-cream",
            
          className
        )}
        {...props}
      />
    );
  }
);

VintageButton.displayName = "VintageButton";

export default VintageButton;
