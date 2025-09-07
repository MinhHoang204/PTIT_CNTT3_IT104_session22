import React from 'react'
import { Card, Button } from "react-bootstrap";

export default function Bai3() {
    const products = [
        {
           id: 1,
           title: "MacBook Air 2018",
           description: "The reason I am selling the machine is because it is too much power for what I need",
           price: "30.000.000 đ",
           image: "https://www.lifewire.com/thmb/UhkR37YezmwP0j_mLWzH44xJRos=/1000x1000/filters:no_upscale():max_bytes(150000):strip_icc()/Macbook-Air_HeroSquare-b01f607ff65345dcbe5b74a357f1a76b.jpg",
        },
        {
           id: 2,
           title: "MacBook Pro 2019",
           description: "The reason I am selling the machine is because it is too much power for what I need",
           price: "30.000.000 đ",
           image: "https://cdn.pickr.com.au/wp-content/uploads/2019/07/67B299A7-4CA2-46FC-B8AE-3370F9EB3F7A.jpeg",
        },
    ];
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {products.map((product) => (
        <Card key={product.id} style={{ width: "18rem" }}>
          <Card.Img variant="top" src={product.image} />
          <Card.Body>
            <Card.Title>{product.title}</Card.Title>
            <Card.Text>{product.description}</Card.Text>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Button variant="primary">Xem chi tiết</Button>
              <span style={{ fontWeight: "bold" }}>{product.price}</span>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  )
}
