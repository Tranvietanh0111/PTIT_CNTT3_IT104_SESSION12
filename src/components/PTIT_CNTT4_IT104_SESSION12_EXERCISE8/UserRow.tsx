import React from "react";

interface User {
    id:number;
    name: string;
    birth: string;
    gender: string;
    address: string;
}

interface UserRowProps{
    index: number,
    user: User;
}
function UserRow ({index, user}: UserRowProps) {
    return (
        <tr>
            <td>{index}</td>
            <td>{user.name}</td>
            <td>{user.birth}</td>
            <td>{user.gender}</td>
            <td>{user.address}</td>
            <td>
                <button>Sửa</button>
                <button style={{
                    background: "#ec5151ff",
                    marginLeft: '10px'
                }}>Xoá</button>
            </td>
        </tr>
    )
}
export default UserRow;