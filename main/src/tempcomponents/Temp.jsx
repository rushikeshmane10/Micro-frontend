import React, { useState } from "react";
import BodyWrapper from "../../../integri/src/components/BodyWrapper";
import {
  CardT,
  CardTitle,
  CardContent,
  CardDescription,
  CardLeftIcon,
  CardRightIcon,
  ButtonT,
} from "@your-org/design-system";

import BadgetT from "../../../packages/tailwind-config/src/TempAtoms/BadgetT";
import { FolderGit2, CircleCheck, TriangleAlert, CircleX } from "lucide-react";

const Temp = () => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedStaticCard, setSelectedStaticCard] = useState(null);

  const cardsData = [
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck,
      badges: [
        { label: "NON-COMPLIANT", icon: CircleX, color: "failure" },
        { label: "COMPLIANT", icon: CircleCheck, color: "success" },
        { label: "NEEDS INTERVENTION", icon: TriangleAlert, color: "warning" },
      ],
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck,
      badges: [
        { label: "Github", icon: FolderGit2, color: "gray" },
        { label: "GitLab", icon: FolderGit2, color: "gray" },
        { label: "GitLab", icon: FolderGit2, color: "gray" },
      ],
    },
  ];

  const staticCardsData = [
    { title: "Critical Card 1", leftIcon: FolderGit2, iconColor: "text-red-600", content: "Critical ...", description: "22 instances" },
    { title: "Critical Card 2", leftIcon: FolderGit2, iconColor: "text-blue-500", content: "Critical ...", description: "22 instances" },
    { title: "Critical Card 3", leftIcon: FolderGit2, iconColor: "text-green-500", content: "Critical ...", description: "22 instances" },
  ];

  return (
    <BodyWrapper>
      {/* First grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-3">
        {cardsData.map((card, index) => {
          const isSelected = selectedCard === index;
          return (
            <CardT
              key={index}
              onClick={() => setSelectedCard(index)}
              className={`cursor-pointer rounded-xl transition-all duration-200 ${
                isSelected
                  ? "border-black border-2 shadow-md bg-white text-black"
                  : "bg-[#f9f9f9] border-gray-300 hover:shadow-sm text-gray-400"
              }`}
            >
              <div className="relative flex">
                {card.leftIcon && <CardLeftIcon icon={card.leftIcon} />}
                <div className={`flex-1 ${!isSelected ? "opacity-70" : ""}`}>
                  <CardTitle>{card.title}</CardTitle>
                  <CardContent>
                    <CardDescription>{card.description}</CardDescription>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {card.badges &&
                        card.badges.map((badge, i) => (
                          <BadgetT
                            key={i}
                            icon={badge.icon}
                            label={badge.label}
                            color={isSelected ? badge.color : "gray"}
                          />
                        ))}
                    </div>
                    <div className="mt-4 flex flex-row gap-1">
                      <ButtonT
                        label={isSelected ? "Selected" : "Select"}
                        buttonType="secondary"
                        customCss="w-[50%]"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCard(index);
                        }}
                      />
                      <ButtonT
                        label={isSelected ? "Selected" : "Select"}
                        customCss="w-[50%]"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCard(index);
                        }}
                      />
                    </div>
                  </CardContent>
                </div>
                {card.rightIcon && isSelected && (
                  <div className="absolute top-2 right-2">
                    <CardRightIcon icon={card.rightIcon} isVisible={isSelected} />
                  </div>
                )}
              </div>
            </CardT>
          );
        })}
      </div>

      {/* Second grid of "critical" cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-3">
        {staticCardsData.map((card, index) => {
          const isSelected = selectedStaticCard === index;
          const baseColor = card.iconColor.replace("text-", ""); // e.g., "red-600"
          const bgClass = `bg-${baseColor}`;

          return (
            <CardT
              key={index}
              onClick={() => setSelectedStaticCard(index)}
              className={`cursor-pointer rounded-lg transition-all duration-200 ${
                isSelected
                  ? `bg-zinc-100 border-l-4 border-${baseColor} shadow-lg`
                  : "bg-white border border-gray-200 shadow-sm"
              }`}
            >
              <div className="relative flex items-center p-4">
                <CardLeftIcon
                  icon={card.leftIcon}
                  customCss={`rounded-lg p-2 flex-shrink-0 ${
                    isSelected ? `${bgClass} text-white scale-[1.5]` : `${card.iconColor} bg-transparent scale-[1.5]`
                  }`}
                />
                <div className="flex-1 ml-4">
                  <CardTitle className={isSelected ? "text-black font-semibold" : "text-gray-900"}>
                    {card.title}
                  </CardTitle>
                  <CardContent className={isSelected ? "text-black" : "text-gray-900"}>
                    {card.content}
                    <CardDescription>{card.description}</CardDescription>
                  </CardContent>
                </div>
              </div>
            </CardT>
          );
        })}

        {/* Example ButtonT */}
        <ButtonT disabled={false}  buttonType="primary" customCss="w-[60%]" label="Filled" icon={<TriangleAlert size={16} />}/>
        <ButtonT  buttonType="secondary" customCss="w-[60%]" label="Outline" icon={<TriangleAlert size={16} />} />
        <ButtonT  buttonType="tertiary" customCss="w-[60%]" label="Disabled" icon={<TriangleAlert size={16} />}/>
        <ButtonT disabled={true}  buttonType="primary" customCss="w-[60%]" label="Filled" icon={<TriangleAlert size={16} />}/>
        <ButtonT  disabled={true} buttonType="secondary" customCss="w-[60%]" label="Outline" icon={<TriangleAlert size={16} />}/>
        <ButtonT  disabled={true} buttonType="tertiary" customCss="w-[60%]" label="Disabled"icon={<TriangleAlert size={16} />}/>

      </div>
    </BodyWrapper>
  );
};

export default Temp;
