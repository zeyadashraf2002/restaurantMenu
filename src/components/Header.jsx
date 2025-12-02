import React from 'react'
import { Col, Row } from 'react-bootstrap'

export default function Header() {
  return (
    <>
    <Row className="justify-content-center mt-4 mb-4">
        <Col md={6}>
          <h4 className="text-center">
            مرحبًا بكم في منيو مطعمنا! استكشفوا تشكيلتنا المتنوعة.
          </h4>
        </Col>
    </Row>
    </>
  )
}
