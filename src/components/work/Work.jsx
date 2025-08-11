import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

import WorkReusable from '../reusable/WorkReusable'
import One from "../../assets/one.png"
import Two from "../../assets/two.png"

const Work = () => {
  return (
    <section className='py-5'>
        <Container>
            <Row>
                <Col lg={4}>
                    <h2>How we work</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                    <a href="#">Get in touch with us</a>
                </Col>
                <Col lg={{span:6, offset:1}}>
                    <Row>
                        <WorkReusable title="Strategy" she={One}/>
                        <WorkReusable title="Wireframing" she={Two}/>
                        <WorkReusable title="Design" she={One}/>
                        <WorkReusable title="Development" she={Two}/>
                        
             
                    </Row>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default Work