import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  BarChart3,
  Target,
  Users,
  ScanLine,
  Eye,
  FileText,
  Shield,
  ScrollText,
  Zap,
  Building,
  DollarSign,
  BookOpen,
} from "lucide-react";
import {
  TbLayoutSidebarLeftExpand,
  TbLayoutSidebarRightCollapse,
} from "react-icons/tb";
import integriIcon from "../../public/Asset/NavbarIcons/IntegriIcon.svg";
import vigilIcon from "../../public/Asset/NavbarIcons/Vigil.svg";
import clarityIcon from "../../public/Asset/NavbarIcons/Clarity.svg";
import watchDogIcon from "../../public/Asset/NavbarIcons/Watchdog.svg";
import companyIcon from "../../public/Asset/NavbarIcons/Company.svg";
import financeIcon from "../../public/Asset/NavbarIcons/Finance.png";
export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({
    INTEGRI: true,
    "CODE INTEGRI": true,
    "MODEL INTEGRI": false, // Only one child open initially
  });

  const toggleDropdown = (label) => {
    setOpenDropdowns((prev) => {
      const newState = { ...prev };
      
      // Check if this is a child dropdown (has parent)
      const isChildDropdown = ["CODE INTEGRI", "MODEL INTEGRI"].includes(label);
      
      if (isChildDropdown) {
        // Close all other child dropdowns first
        ["CODE INTEGRI", "MODEL INTEGRI"].forEach(childLabel => {
          if (childLabel !== label) {
            newState[childLabel] = false;
          }
        });
        // Toggle the clicked child dropdown
        newState[label] = !prev[label];
      } else {
        // For parent dropdowns, just toggle normally
        newState[label] = !prev[label];
      }
      
      return newState;
    });
  };

  const menuItems = [
    {
      label: "INTEGRI",
      icon: <img src={integriIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: true,
      subItems: [
        {
          label: "CODE INTEGRI",
          hasChevron: true,
          children: [
            { label: "Dashboard", icon: <BarChart3 size={16} /> },
            { label: "Targets", icon: <Target size={16} /> },
            { label: "Scans", icon: <ScanLine size={16} /> },
          ],
        },
        {
          label: "MODEL INTEGRI",
          hasChevron: true,
          children: [
            { label: "Dashboard", icon: <BarChart3 size={16} /> },
            { label: "Agents", icon: <Users size={16} /> },
            { label: "Scans", icon: <ScanLine size={16} /> },
          ],
        },
      ],
    },
    {
      label: "VIGIL",
      icon: <img src={vigilIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: false,
    },
    {
      label: "CLARITY",
      icon: <img src={clarityIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: true,
    },
    {
      label: "WATCHDOG",
      icon: <img src={watchDogIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: false,
    },
    {
      label: "COMPANY",
      icon: <img src={companyIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: true,
    },
    {
      label: "FINANCE",
      icon: <img src={financeIcon} className="w-[17.884px] h-[17.884px]" />,
      hasChevron: true,
    },
  ];

  return (
    <div
      style={{
        background:
          "linear-gradient(0deg, rgba(0, 0, 0, 0.32) 0%, rgba(0, 0, 0, 0.32) 100%), radial-gradient(63.8% 100% at 50% 0%, rgba(22, 50, 79, 0.80) 0%, rgba(22, 50, 79, 0.00) 100%), #111",
      }}
      className="flex pt-12 border-t border-gray-700 h-screen relative overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
      onMouseEnter={() => setCollapsed(false)}
      onMouseLeave={() => setCollapsed(true)}
    >
      <div
        className={`${
          collapsed ? "w-20" : "w-64"
        } text-white flex flex-col transition-all duration-1000 ease-[cubic-bezier(0.25,0.8,0.25,1)] h-full`}
      >
        <div className="flex-1 py-4 px-3">
          {menuItems.map((item) => (
            <div key={item.label} className="border-b border-gray-800">
              <div
                className={`flex items-center rounded-md cursor-pointer transition-colors group p-[6px]`}
                onClick={() => item.hasChevron && toggleDropdown(item.label)}
              >
                <div
                  className={`flex-shrink-0 transition-colors duration-300 ${
                    collapsed
                      ? "flex h-[44px] w-[42px] items-center justify-center rounded-xl border border-gray-700 text-gray-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item.icon}
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 py-4 ${
                    collapsed ? "opacity-0 w-0" : "opacity-100 w-auto ml-3"
                  }`}
                >
                  <span className="text-sm font-medium tracking-wide whitespace-nowrap">
                    {item.label}
                  </span>
                </div>

                {item.hasChevron && !collapsed && (
                  <div className="ml-auto text-gray-400 group-hover:text-white transition-transform duration-300">
                    {openDropdowns[item.label] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </div>
                )}
              </div>

              {/* Parent dropdown content */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openDropdowns[item.label] && item.subItems && !collapsed
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                {item.subItems && (
                  <div className="space-y-2 pb-2">
                    {item.subItems.map((subItem) => (
                      <div key={subItem.label}>
                        <div
                          className="flex items-center justify-between p-[6px] rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-800 group"
                          onClick={() => toggleDropdown(subItem.label)}
                        >
                          <span className="text-sm font-medium tracking-wide text-gray-300 group-hover:text-white transition-colors duration-200">
                            {subItem.label}
                          </span>
                          {subItem.hasChevron && (
                            <div className="text-gray-400 group-hover:text-white transition-all duration-300">
                              {openDropdowns[subItem.label] ? (
                                <ChevronDown size={16} />
                              ) : (
                                <ChevronRight size={16} />
                              )}
                            </div>
                          )}
                        </div>

                        {/* Child dropdown content with smooth animation */}
                        <div
                          className={`overflow-hidden transition-all duration-500 ease-in-out ml-3 ${
                            openDropdowns[subItem.label] && subItem.children
                              ? "max-h-96 opacity-100 mt-2"
                              : "max-h-0 opacity-0 mt-0"
                          }`}
                        >
                          {subItem.children && (
                            <div className="space-y-1">
                              {subItem.children.map((child) => (
                                <div
                                  key={child.label}
                                  className="flex items-center space-x-2.5 p-[6px] rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-800 group transform hover:translate-x-1"
                                >
                                  <div className="flex-shrink-0 text-gray-400 group-hover:text-white transition-colors duration-200">
                                    {child.icon}
                                  </div>
                                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-200">
                                    {child.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
