import React from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Carousel from "react-bootstrap/Carousel";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import image from "./assets/image.png";
import imagecopy2 from "./assets/imagecopy2.png";
import imagecopy3 from "./assets/imagecopy3.png";
import "./MyflipCart.css";

function MyflipCart() {
  return (
    <>
      {/* Header/Navbar */}
      <Navbar bg="light" expand="lg" className="shadow-sm py-2">
        <Container fluid>
          <Row className="w-100 align-items-center">
            {/* Logo */}
            <Col xs={2} md={2}>
              <Navbar.Brand href="#">
                <img
                  src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg"
                  alt="Flipkart Logo"
                  height="30"
                />
              </Navbar.Brand>
            </Col>

            {/* Search Bar */}
            <Col xs={6} md={6}>
              <Form className="d-flex">
                <Form.Control
                  type="search"
                  placeholder="Search for products, brands and more"
                  className="me-2"
                />
                <Button variant="primary">Search</Button>
              </Form>
            </Col>

            {/* Right side */}
            <Col xs={4} md={4} className="d-flex justify-content-end gap-3">
              <Button variant="outline-primary" size="sm">
                <FaUser className="me-1" /> Login
              </Button>
              <Button variant="outline-primary" size="sm">
                <FaShoppingCart className="me-1" /> Cart
              </Button>
              <Button variant="outline-primary" size="sm">
                Become a Seller
              </Button>
            </Col>
          </Row>
        </Container>
      </Navbar>

      {/* Categories Row */}
      <Container fluid className="py-3 border-bottom text-center">
        <Row className="justify-content-center">
          {[
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100", label: "Mobiles" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/0ff199d1bd27eb98.png?q=100", label: "Electronics" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/dff3f7adcf3a90c6.png?q=100", label: "TVs & Appliances" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/0ff199d1bd27eb98.png?q=100", label: "Fashion" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/0ff199d1bd27eb98.png?q=100", label: "Home" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/3c647c2e0d937dc5.png?q=100", label: "Appliances" },
            { img: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/b3020c99672953b9.png?q=100", label: "Travel" },
          ].map((cat, index) => (
            <Col key={index} xs={4} sm={3} md={2} className="mb-3">
              <img src={cat.img} alt={cat.label} height="50" />
              <p className="small mt-2">{cat.label}</p>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Carousel Row */}
      <Container fluid className="px-0">
        <Row>
          <Col>
            <Carousel fade>
              <Carousel.Item>
                <img className="d-block w-100" src={image} alt="First slide" />
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100" src={imagecopy2} alt="Second slide" />
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100" src={imagecopy3} alt="Third slide" />
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default MyflipCart;
