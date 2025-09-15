import React,{ useState } from 'react'
import BodyWrapper from '../../../integri/src/components/BodyWrapper';
import {
  CardT,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
  CardLeftIcon,
  CardRightIcon,
  InputT,
} from "@your-org/design-system";

import BadgetT from '../../../packages/tailwind-config/src/TempAtoms/BadgetT';

import {FolderGit2, CircleCheck  } from "lucide-react"; // example icons

const Temp = () => {
  
  //logic for card selected

  const [selectedCard,setSelectedCard]=useState(null);

//Data for the  Cards
  const cardsData = [
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],

    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],

    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],

    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],

    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Chloe GPT Chat Assistant",
      description:
        "Chloe GPT Chat Assistant is your intelligent companion for seamless communication. It leverages advanced AI to provide instant responses.",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],

    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Starlight Code Analysis",
      leftIcon: FolderGit2,
      rightIcon: CircleCheck ,
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badges: [
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
      { label: "Github", icon: FolderGit2, color: "gray" },
      { label: "GitLab", icon: FolderGit2, color: "gray" },
    ],
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 332,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 42,
    },

    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 232,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 332,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 42,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "gray",
      repos: 52,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "gray",
      repos: 42,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "gray",
      repos: 52,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "gray",
      repos: 42,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 42,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 52,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 42,
    },
    {
      title: "Starlight Code Analysis",
      description:
        "Integrated static analysis to catch bugs and vulnerabilities before they reach production. Maintain high code quality with customizable rule sets.",
      badgeColor: "indigo",
      repos: 42,
    },

  ];
  return (
    <BodyWrapper>

      <div>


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

              {/* Wrap all text and badges to apply opacity for deselected */}
              <div className={`flex-1 ${isSelected ? "" : "opacity-50"}`}>
                <CardTitle>{card.title}</CardTitle>
                <CardContent>
                  <CardDescription>{card.description}</CardDescription>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {card.badges
                      ? card.badges.map((badge, i) => (
                          <BadgetT
                            key={i}
                            icon={badge.icon}
                            label={badge.label}
                            value={badge.value}
                            color={isSelected ? badge.color : "gray"}
                          />
                        ))
                      : card.repos !== undefined ? (
                          <BadgetT
                            label="Repositories"
                            value={card.repos}
                            color={isSelected ? card.badgeColor || "indigo" : "gray"}
                          />
                        ) : null}
                  </div>
                </CardContent>
              </div>

              {/* Right Icon visible only if selected */}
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

        <div className="w-48">
        <InputT
        type ="date"
        customCss='w-full'
        placeholder='Type your text here.'
        >
        </InputT>

        </div>

        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
        <p>Temp</p>
      </div>
    </BodyWrapper>

  )

}

export default Temp;