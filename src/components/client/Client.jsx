import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Man from "../../assets/man.png"
import "./client.css"
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";



function SampleNextArrow(props) {
  const {onClick } = props;
  return (
    <div className='next'
      onClick={onClick}
    >
        <IoIosArrowForward />
    </div>
  );
}

function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
    <div className='prev'
      onClick={onClick}
    >
        <IoIosArrowBack />
    </div>
  );
}

const Client = () => {
    var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  return (
    <div className='my-5'>
       <Container>
            <Row>
                <Col lg={4}>
                    <div className="">
                        <h3>What our clients say about us</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                    </div>
                </Col>
                <Col lg={8}>
                    <Slider {...settings}>

                    <div className="">
                        <h4>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h4>
                        <div className="c_main">
                            <div className="">
                                <img src={Man} alt="" />
                            </div>
                            <div className="">
                                <h6>Jenny Wilson</h6>
                                <p>Vice President</p>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <h4>"The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."</h4>
                        <div className="c_main">
                            <div className="">
                                <img src={Man} alt="" />
                            </div>
                            <div className="">
                                <h6>Jenny Wilson</h6>
                                <p>Vice President</p>
                            </div>
                        </div>
                    </div>
                    </Slider>
                </Col>
            </Row>
       </Container>
    </div>
  )
}

export default Client
