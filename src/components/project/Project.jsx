import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Big from "../../assets/big.png"
import Small from "../../assets/small.png"
import "./project.css"

const Project = () => {
  return (
    <>
        <Container>
            <Row>
                <Col lg={6}>
                    <h2>View our projects</h2>
                </Col>
                <Col lg={6}>
                   <div className="text-end">
                     <h4>View More </h4>
                   </div>
                </Col>
            </Row>
            <Row>
                <Col lg={8}>
                    <div className="big_one">
                        <img src={Big} alt="" />
                        <div className="big_iiner">
                            <h2>Workhub office Webflow </h2>
                            <h2>Webflow Design </h2>
                            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam </p>
                        </div>
                    </div>
                </Col>
                <Col lg={4}>
                    <div className="">
                        <img src={Small} alt="" />
                    </div>
                    <div className="mt-4">
                        <img src={Small} alt="" />
                    </div>
                </Col>
            </Row>
        </Container>
    </>
  )
}

export default Project
