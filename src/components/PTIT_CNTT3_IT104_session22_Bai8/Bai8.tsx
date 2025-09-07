import React from 'react'
import { Button, Col, Form, Row } from "react-bootstrap";

export default function Bai8() {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
       event.preventDefault();
       const formData = new FormData(event.currentTarget);
       console.log("Form values:", Object.fromEntries(formData.entries()));
    };
  return (
    <div style={{ maxWidth: "650px", margin: "0 auto", padding: "20px" }}>
      <h2 className="text-center mb-4">Đăng ký tài khoản</h2>

      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" placeholder="Nhập email" required />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="formPassword">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control type="password" name="password" placeholder="Nhập mật khẩu" required />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="formFullname">
          <Form.Label>Họ và tên</Form.Label>
          <Form.Control type="text" name="fullname" placeholder="Ví dụ: Nguyễn Văn A" required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formAddress">
          <Form.Label>Địa chỉ</Form.Label>
          <Form.Control type="text" name="address" placeholder="Ví dụ: Thanh Xuân, Hà Nội" required />
        </Form.Group>

        <Row className="mb-3">
          <Col md={4}>
            <Form.Group controlId="formCity">
              <Form.Label>Thành phố</Form.Label>
              <Form.Select name="city" required>
                <option value="">Chọn thành phố</option>
                <option value="hanoi">Hà Nội</option>
                <option value="hcm">Hồ Chí Minh</option>
                <option value="danang">Đà Nẵng</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="formDistrict">
              <Form.Label>Quận</Form.Label>
              <Form.Select name="district" required>
                <option value="">Chọn quận</option>
                <option value="thanhxuan">Thanh Xuân</option>
                <option value="caugiay">Cầu Giấy</option>
                <option value="dongda">Đống Đa</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="formZipcode">
              <Form.Label>Mã bưu điện</Form.Label>
              <Form.Control type="text" name="zipcode" placeholder="Nhập mã" required />
            </Form.Group>
          </Col>
        </Row>

        <div className="text-center">
          <Button type="submit" variant="primary">
            Submit
          </Button>
        </div>
      </Form>
    </div>
  )
}
