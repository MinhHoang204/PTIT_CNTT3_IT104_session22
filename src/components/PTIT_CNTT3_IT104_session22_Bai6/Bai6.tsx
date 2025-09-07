import React from 'react'
import { Spinner } from "react-bootstrap";

export default function Bai6() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <Spinner animation="border" variant="primary" />
      <Spinner animation="border" variant="secondary" />
      <Spinner animation="border" variant="success" />
    </div>
  )
}
