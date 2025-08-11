import React from 'react'
import { Col } from 'react-bootstrap'


const WorkReusable = ({title,she}) => {
    
    return (
        <Col lg={6}>
            <img src={she} alt="" />
            <h3>{title}</h3>
            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p>
        </Col>
    )
}

export default WorkReusable