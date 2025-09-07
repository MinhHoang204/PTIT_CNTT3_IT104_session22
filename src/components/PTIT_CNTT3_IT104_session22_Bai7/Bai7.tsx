import React, {useState} from 'react'
import { Toast, Button } from "react-bootstrap";

export default function Bai7() {
    const [show, setShow] = useState(true);
  return (
    <div>
      <Button onClick={() => setShow(true)}>Hiện Toast</Button>
      <Toast
        show={show}
        onClose={() => setShow(false)}
        style={{ position: "absolute", top: 20, right: 20 }}
      >
        <Toast.Header closeButton>
          <strong className="me-auto">Cảnh báo</strong>
        </Toast.Header>
        <Toast.Body>Lỗi kết nối máy chủ.</Toast.Body>
      </Toast>
    </div>
  )
}
