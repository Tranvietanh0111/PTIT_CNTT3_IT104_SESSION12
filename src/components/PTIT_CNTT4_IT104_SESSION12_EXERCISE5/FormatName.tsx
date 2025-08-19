import React, { lazy } from "react";

interface User {
  firstName: string;
  lastName: string;
}

export default function FormatName() {
  let user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  function formatName(user: User): string {
    return `${user.firstName} ${user.lastName}`;
  }
  return <><h3>Họ và tên: {formatName(user)}</h3></>;
}
