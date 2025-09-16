import React from "react";

import { useState } from "react";
import BodyWrapper from "../components/BodyWrapper";
import { DropDownComponent } from "@your-org/design-system";
import { CommonTable } from "@your-org/design-system";
function About() {
  const [rowsCount, setRowsCount] = useState(10);
  const [page, setPage] = useState(0);
  const columns = ["NAME", "EMAIL ID", "ROLES", "STATUS", "ACTION"];

  const tableData = [
    {
      name: "SAVANNAH NGUYEN",
      email: "manhhachkt08@gmail.com",
      roles: ["Organization Admin"],
      status: "Active",
    },
    {
      name: "JANE COOPER",
      email: "vuhaithuongnute@gmail.com",
      roles: ["Module Admin"],
      status: "Active",
    },
    {
      name: "KATHRYN MURPHY",
      email: "nvt.isst.nute@gmail.com",
      roles: ["Module Admin"],
      status: "Active",
      locked: true,
    },
    {
      name: "ROBERT FOX",
      email: "binhan628@gmail.com",
      roles: ["Operations Team", "Module Admin"],
      status: "Active",
    },
    {
      name: "JEROME BELL",
      email: "tienlapspktnd@gmail.com",
      roles: ["Operations Team"],
      status: "Inactive",
    },
    {
      name: "JENNY WILSON",
      email: "trungkienspktnd@gmail.com",
      roles: ["Organization Admin"],
      status: "Active",
    },
    {
      name: "ALBERT FLORES",
      email: "deanna.curtis@example.com",
      roles: ["Module Admin"],
      status: "Active",
    },
    {
      name: "RONALD RICHARDS",
      email: "curtis.weaver@example.com",
      roles: ["Read only"],
      status: "Inactive",
    },
    {
      name: "ROBERT FOX",
      email: "michael.mitc@example.com",
      roles: ["Read only"],
      status: "Active",
    },
  ];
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
    <>
      <BodyWrapper>
        <div className="mb-4">
          <DropDownComponent
            users={users}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
          />
        </div>
        <CommonTable
          length={20}
          setPage={setPage}
          page={page}
          rowsCount={rowsCount}
          tableData={tableData}
          columns={columns}
        />
      </BodyWrapper>
    </>
  );
}

export default About;
