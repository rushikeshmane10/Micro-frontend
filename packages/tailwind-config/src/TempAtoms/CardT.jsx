import React from "react";
import BadgeT from "./BadgetT"; // BadgeT component

// Main wrapper
function CardT({ className = "", children, onClick, isSelected = false }) {
  return (
    <div
      onClick={onClick} // attach click handler if provided
      className={`py-4  rounded-xl border shadow-md hover:shadow-lg transition-shadow duration-50 flex flex-col space-y-6 ${className}`}
    >
      {children}
    </div>
  );
}

// Title
function CardTitle({ children }) {
  return (
    <div className="w-full h-12 flex items-center px-4 text-base font-bold uppercase tracking-wide text-gray-900">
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
  return <p className="text-sm text-gray-600 leading-relaxed">{children}</p>;
}

// Footer / Badge
function CardFooter({ repos, badgeColor }) {
  return (
    <div className="mt-2">
      <BadgeT label="Repositories added" value={repos} color={badgeColor} />
    </div>
  );
}

// Left Icon
function CardLeftIcon({ icon: Icon }) {
  return (
    <div className="p-4 h-full w-16">
      <Icon className="w-10 h-8 text-gray-600 top-2" />
    </div>
  );
}

// Right Icon
function CardRightIcon({ icon: Icon, isVisible = false }) {
  if (!isVisible) return null; // hide initially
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
