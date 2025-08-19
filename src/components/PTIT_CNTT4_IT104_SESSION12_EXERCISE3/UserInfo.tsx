import React from 'react'

export default function UserInfo() {
    let user = {
        name: "Nguyễn Văn A",
        gender: "Nam",
        birthDate: "06/03/2024",
        email: "nva@gmail.com",
        address: "Thanh Xuân, Hà Nội"
    }
  return (
    <div>
        <h2>Thông tin cá nhân</h2>
        <ul>
            <li>Họ và tên: <strong>{user.name}</strong></li>
            <li>Giới tính: <strong>{user.gender}</strong></li>
            <li>Ngày sinh: <strong>{user.birthDate}</strong></li>
            <li>Email: <strong>{user.email}</strong></li>
            <li>Địa chỉ: <strong>{user.address}</strong></li>
        </ul>
    </div>
  )
}
