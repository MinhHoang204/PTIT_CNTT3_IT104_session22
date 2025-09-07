import React, {useState} from 'react'
import { Alert } from "react-bootstrap";

export default function Bai5() {
    const [showSuccess, setShowSuccess] = useState(true);
    const [showError, setShowError] = useState(true);
    const [showWarning, setShowWarning] = useState(true);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "400px" }}>
      {showSuccess && (
        <Alert variant="success" onClose={() => setShowSuccess(false)} dismissible>
          Thêm tài khoản thành công.
        </Alert>
      )}
      {showError && (
        <Alert variant="danger" onClose={() => setShowError(false)} dismissible>
          Thêm mới tài khoản thất bại.
        </Alert>
      )}
      {showWarning && (
        <Alert variant="warning" onClose={() => setShowWarning(false)} dismissible>
          Tên không được để trống.
        </Alert>
      )}
    </div>
  )
}
