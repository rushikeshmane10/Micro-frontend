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
import { FolderGit2, CircleCheck } from "lucide-react"; // example icons

const Temp = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  // Example card data
  const cardsData = [
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck,
      badges: [
        { label: "Github", icon: FolderGit2, color: "gray" },
        { label: "GitLab", icon: FolderGit2, color: "gray" },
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
      ],
    },
    // Add more cards as needed
  ];

  return (
    <BodyWrapper>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-3">
        {cardsData.map((card, index) => {
          const isSelected = selectedCard === index;

          return (
            <CardT
              key={index}
              onClick={() => setSelectedCard(index)}
              className={`
                cursor-pointer
                rounded-xl
                transition-all duration-200
                ${isSelected
                  ? "border-black border-2 shadow-md bg-white text-black"
                  : "bg-[#f9f9f9] border-gray-300 hover:shadow-sm text-gray-400"
                }
              `}
            >
              <div className="relative flex">
                {card.leftIcon && <CardLeftIcon icon={card.leftIcon} />}

                <div className={`flex-1 ${isSelected ? "" : "opacity-70"}`}>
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

                    {/* Render the button inside the card */}
                    <div className="mt-4 flex flex-row gap-1 center">
                      <ButtonT
                        label={isSelected ? "Selected" : "Select"}
                        button_type="outline"
                        customCss="w-[50%]"
                        
                        onClick={(e) => {
                          e.stopPropagation(); // prevent card click from firing
                          setSelectedCard(index);
                        }}
                      />
                      <ButtonT
                        label={isSelected ? "Selected" : "Select"}
                        button_type="filled"
                        customCss="w-[50%]"
                        onClick={(e) => {
                          e.stopPropagation(); // prevent card click from firing
                          setSelectedCard(index);
                        }}
                      />
                    </div>
                  </CardContent>
                </div>

                {/* Right icon visible only if selected */}
                {card.rightIcon && isSelected && (
                  <div className="absolute top-2 right-2">
                    <CardRightIcon icon={card.rightIcon} isVisible={isSelected} />
                  </div>
                )}
              </div>
            </CardT>
          );
        })}

        <div>
           <ButtonT
                        label={"Select"}
                        button_type="filled"
                        customCss="w-[50%]"
                        icon={<CircleCheck />}
                       
                      />
        </div>
      </div>
    </BodyWrapper>
  );
};

export default Temp;
