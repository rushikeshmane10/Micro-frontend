import { useState } from "react";
import BodyWrapper from "../components/BodyWrapper";
import { DropDownComponent ,FileInputBox} from "@your-org/design-system";

function HomeSection() {
  const users = [
    {
      id: 1,
      name: "Leslie Alexander",
      avatar: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    },
    {
      id: 2,
      name: "Michael Gough",
      avatar: "https://flowbite.com/docs/images/people/profile-picture-2.jpg",
    },
    {
      id: 3,
      name: "Lana Byrd",
      avatar: "https://flowbite.com/docs/images/people/profile-picture-4.jpg",
    },
    {
      id: 4,
      name: "Jessica Lee",
      avatar: "https://flowbite.com/docs/images/people/profile-picture-1.jpg",
    },
    {
      id: 5,
      name: "Thomas Lean",
      avatar: "https://flowbite.com/docs/images/people/profile-picture-3.jpg",
    },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <BodyWrapper>
      <div>
        <DropDownComponent
          users={users}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        <FileInputBox/>
        <p>111122vvvvv222dddddd2dddd</p>
        <p>demo</p>
        <p>demo</p>
        <p>demo</p>
        <p>demo</p>
        <p>demo</p>
        
      </div>
    </BodyWrapper>
  );
}

export default HomeSection;
