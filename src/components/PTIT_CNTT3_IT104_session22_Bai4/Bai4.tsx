import React from 'react'
import { Dropdown } from "react-bootstrap";

export default function Bai4() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="light" id="dropdown-basic">
        Nguyễn Văn Nam
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item>Cài đặt</Dropdown.Item>
        <Dropdown.Item>Đổi mật khẩu</Dropdown.Item>
        <Dropdown.Item>Đăng xuất</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  )
}
