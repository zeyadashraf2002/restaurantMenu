import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'

export const FoodList = ({ itemsData }) => {
  return (
    <>
      <Row className="mt-4">
        {itemsData.length >= 1 ? (
          itemsData.map((item) => (
            <Col 
              key={item.id} 
              xs={12} sm={6} md={4} lg={3} 
              className="d-flex justify-content-center mb-4"
            >
              <Card style={{ width: '18rem' }} className="shadow-sm">
                <Card.Img variant="top" src={item.img} />
                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.desc}</Card.Text>
                  <Card.Text className="fw-bold text-start">
                    {item.price}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <h2 className="text-center mt-4 mb-4">لا يوجد عناصر لعرضها</h2>
        )}
      </Row>
    </>
  )
}
