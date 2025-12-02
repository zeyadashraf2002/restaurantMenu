import React from 'react'
import { Col, Row } from 'react-bootstrap'

export default function Header() {
  return (
    <>
      <Row className="justify-content-center mt-4 mb-4">
        <Col md={6}>
          <h4 className="text-center fade-in">
            مرحبًا بكم في قائمتنا! اكتشفوا أشهى الأطباق المتنوعة طوال اليوم.
          </h4>
        </Col>
      </Row>
    </>
  )
}
