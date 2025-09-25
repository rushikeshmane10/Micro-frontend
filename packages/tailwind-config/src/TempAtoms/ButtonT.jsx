import { Button } from "flowbite-react";

export default function ButtonT({
  label = "Click Me",
  customCss = "",
  icon,
  iconPosition = "after",
<<<<<<< Updated upstream
  buttonType = "primary", 
  disabled = false,
}) {
  const baseStyles =
    "flex items-center justify-center gap-2 rounded-lg px-3 py-2 w-[128px] h-[37px] relative overflow-hidden text-sm font-medium font-[Montserrat] leading-tight transition-all duration-200";

  const variants = {
    primary: {
      default: "bg-cyan-950 text-white border-none",
      hover: "hover:bg-slate-800",
      disabled: "bg-stone-300 text-white cursor-not-allowed",
    },
    secondary: {
      default: "text-[#173b4e] border border-[#173b4e] bg-white",
      // Hover property on bg isn't working....[for the secondary only]
      hover:
        "hover:!bg-[#000000] hover:text-[#173b4e] hover:outline hover:outline-1 hover:outline-[#173b4e]",
      disabled:
        "bg-[#C4C4C4] border border-stone-300 text-stone-300 cursor-not-allowed",
    },
    tertiary: {
      default: "text-cyan-950/80 border border-transparent bg-transparent",
      hover: "hover:bg-slate-100 hover:underline hover:text-cyan-950/80",
      disabled:
        "text-stone-300 cursor-not-allowed bg-transparent border-none",
    },
=======
  button_type = "filled",
  disabled = false,
}) {
  // 🔒 Force convert string → boolean
  const isDisabled = disabled === true || disabled === "true";

  const baseStyles =
    "flex items-center justify-center gap-2 rounded-lg px-3 py-2 w-[128px] h-[37px] relative overflow-hidden text-sm font-medium font-[Montserrat] leading-tight transition-all duration-200";
  
  const variants = {
    filled: isDisabled
      ? "bg-stone-300 text-white cursor-not-allowed"
      : "bg-cyan-950 text-white hover:bg-slate-800 active:scale-95 border-none",
    outline: isDisabled
      ? "bg-stone-200 text-gray-400 border border-gray-300 cursor-not-allowed"
      : "bg-white text-[#173b4e] border border-[#173b4e] hover:bg-[#f5f5f5] active:scale-95",
>>>>>>> Stashed changes
  };

  const currentVariant = variants[buttonType] || variants.primary;

  return (
<<<<<<< Updated upstream
    <Button
      disabled={disabled}
      className={`${baseStyles} ${
        disabled ? currentVariant.disabled : currentVariant.default
      } ${!disabled ? currentVariant.hover : ""} ${customCss} focus:outline-none focus:ring-0`}
    >
      {/* The focus property used above is to remove the predefined css  outline of the flowbite */}
      <div
        className={`flex items-center gap-2 ${
          iconPosition === "after" ? "flex-row" : "flex-row-reverse"
        } justify-center`}
=======
    <button
      disabled={isDisabled}
      className={`${baseStyles} ${variants[button_type] || variants.filled} ${customCss}`}
    >
      <div
        className={`flex items-center gap-2 ${
          iconPosition === "after" ? "flex-row" : "flex-row-reverse"
        }`}
>>>>>>> Stashed changes
      >
        {icon && <span>{icon}</span>}
        <span>{label}</span>
      </div>
    </Button>
  );
}
