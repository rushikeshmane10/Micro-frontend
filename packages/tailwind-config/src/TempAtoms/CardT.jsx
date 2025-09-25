import React from "react";
import BadgeT from "./BadgetT"; // Badge component

// Main Card wrapper
function CardT({ className = "", children, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`w-96 h-44 relative ${className}`} // width and height only
    >
      {children}
    </div>
  );
}


// Title
function CardTitle({ children }) {
  return (
    <div className="w-full h-12 flex items-center px-4 text-xs font-semibold font-[Montserrat] uppercase text-gray-900">
      {children}
    </div>
  );
}

// Content wrapper
function CardContent({ children }) {
  return <div className="p-4 flex flex-col space-y-3">{children}</div>;
}

// Description
function CardDescription({ children }) {
  return (
    <p className="text-xs font-normal font-[Montserrat] text-gray-700 leading-tight">
      {children}
    </p>
  );
}

// Footer / Badge
function CardFooter({ repos, badgeColor }) {
  return (
    <div className="mt-2">
      <BadgeT
        label="Repositories added"
        value={repos}
        color={badgeColor || "indigo"}
      />
    </div>
  );
}

// Left Icon
function CardLeftIcon({ icon: Icon }) {
  return (
    <div className="p-4 h-full w-16">
      <Icon className="w-10 h-8 text-gray-600" />
    </div>
  );
}

// Right Icon
function CardRightIcon({ icon: Icon, isVisible = false }) {
  if (!isVisible) return null;
  return <Icon className="w-7 h-7 text-green-700" />;
}

export default CardT;
export {
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
  CardLeftIcon,
  CardRightIcon,
};
