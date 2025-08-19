import React from "react";
import UserRow from "./UserRow";

interface User {
  id: number;
  name: string;
  birth: string;
  gender: string;
  address: string;
}

let users: User[] = [
  {
    id: 1,
    name: "Malcolm Lockyer",
    birth: "21/03/1961",
    gender: "Nam",
    address: "New york",
  },
  {
    id: 2,
    name: "Maria",
    birth: "11/02/1990",
    gender: "Nữ",
    address: "London",
  },
];

function UserTable() {
  return (
    <table
      border={1}
      cellPadding={10}
      style={{
        borderCollapse: "collapse",
        width: "100%",
        textAlign: "center",
      }}
    >
      <thead style={{ backgroundColor: "#f5f7fa" }}>
        <tr>
          <th>STT</th>
          <th>Họ và tên</th>
          <th>Ngày sinh</th>
          <th>Giới tính</th>
          <th>Địa chỉ</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {users.map((item, index) => (
          <UserRow key={item.id} index={index + 1} user={item} />
        ))}
      </tbody>
    </table>
  );
}
export default UserTable;