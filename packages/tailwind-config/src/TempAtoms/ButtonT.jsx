export default function ButtonT({
  label = "Clickme",
  customCss = "",
  icon,
  iconPosition = "after",
  button_type = "filled",
}) {
  // 🎨 Base styles
  const baseStyles =
    "flex items-center justify-center gap-2 rounded-md px-3 py-2 w-[128px] h-[37px] relative overflow-hidden text-sm font-medium font-[Montserrat] leading-[150%] transition-all duration-200";
 // 🟦 Variants for button types
  const variants = {
    filled: "bg-[#173b4e] text-white hover:bg-[#1f4c63] active:scale-95 border-none",
    outline:
      "bg-white text-[#173b4e] border border-[#173b4e] hover:bg-[#173b4e] hover:text-white active:scale-95",
  };

  return (
    <button className={`${baseStyles} ${variants[button_type]} ${customCss}`}>
      <div
        className={`flex items-center gap-2 ${
          iconPosition === "after" ? "flex-row" : "flex-row-reverse"
        }`}

      >
        {icon && <span>{icon}</span>}
        <span>{label}</span>
      </div>
    </button>
  );
}
