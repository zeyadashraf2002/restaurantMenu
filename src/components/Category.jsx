
import React from 'react'
import { Button, Col, Row } from 'react-bootstrap'

export default function Category({ filterCategory }) {
  return (
    <Row className="d-flex justify-content-center mt-4">
      <Col md={8} className="d-flex gap-3 flex-wrap justify-content-center">

        <Button className="btn-success" size="lg" onClick={() => filterCategory("الكل")}>
          الكل
        </Button>

        <Button className="btn-success" size="lg" onClick={() => filterCategory("فطار")}>
          فطار
        </Button>

        <Button className="btn-success" size="lg" onClick={() => filterCategory("غداء")}>
          غداء
        </Button>

        <Button className="btn-success" size="lg" onClick={() => filterCategory("عشاء")}>
          عشاء
        </Button>

      </Col>
    </Row>
  )
}

