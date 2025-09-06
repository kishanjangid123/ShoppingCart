import React, { useState } from "react";
import {
  Card,
  Col,
  Row,
  Button,
  Carousel,
  Nav,
  Navbar,
  Container,
  NavLink,
  Offcanvas,
  Modal,
} from "react-bootstrap";
import logo from "../images/logo.png";
import { items } from "../Data/Item";
import { Stack } from "@fluentui/react";
import { useShoppingCart } from "../Context/Shoppingcart";
import Star from "../images/Star.png";
import iphone from "../images/iphone.jpg";
import pc from "../images/pc.jpg";
import tvv from "../images/tvv.jpg";
import earphone from "../images/earphone.jpg";
import Shirts from "../images/shirts.jpg";
import cover from "../images/cover.jpg";
import images from "../images/images.jpg";
import car from "../images/car.jpg";
import botel from "../images/botel.jpg";
import download from "../images/download.jpg";
import display from "../images/display.jpg";

const Store = () => {
  const {
    getItemQuantity,
    incresscartQuantity,
    decresscartQuantity,
    removeFromCart,
  }: any = useShoppingCart();

  const { openCart, cartquantity }: any = useShoppingCart();

  const [show, setShow] = useState(false);
  const Handleclose = () => setShow(false);
  const HandleShow = () => setShow(true);

  const [query, setQuery] = useState("");

  return (
    <>
      {/* <div>
        <Offcanvas show={show} onHide={Handleclose}>
          <Offcanvas.Header closeButton></Offcanvas.Header>
          <Offcanvas.Body>
            <h1 className="text-danger">Can't Delever.!!</h1>
            <h5>Because This Product is Not Available </h5>
          </Offcanvas.Body>
        </Offcanvas>
      </div> */}

      <div>
        <Modal show={show} onHide={Handleclose}>
          <Modal.Header closeButton></Modal.Header>
          <Modal.Body>
            <h1 className="text-danger">Can't Delever.!!</h1>
            <h5>Because This Product is Not Available </h5>
          </Modal.Body>
          <Modal.Footer></Modal.Footer>
        </Modal>
      </div>

      <div>
        <Navbar>
          <Container>
            <Nav>
              <Nav.Link as={NavLink}>
                <img src={logo} alt="Logo" />
              </Nav.Link>
              <Nav.Link
                style={{
                  fontWeight: 600,
                  marginTop: "15px",
                  paddingLeft: "100px ",
                  color: "white",
                }}
              >
                catagories
              </Nav.Link>
              <Nav.Link
                style={{
                  fontWeight: 600,
                  marginTop: "15px",
                  paddingLeft: "50px ",
                  color: "white",
                }}
              >
                Deals
              </Nav.Link>
              <Nav.Link
                style={{
                  fontWeight: 600,
                  marginTop: "15px",
                  paddingLeft: "50px ",
                  color: "white",
                }}
              >
                What's New
              </Nav.Link>
              <Nav.Link
                style={{
                  fontWeight: 600,
                  marginTop: "15px",
                  paddingLeft: "50px ",
                  color: "white",
                }}
              >
                Delivery
              </Nav.Link>

              <div style={{ marginTop: "12px", marginLeft: "40px" }}>
                <input
                  className="form-control"
                  type="search"
                  style={{
                    border: "none",
                    marginTop: "6px",
                    backgroundColor: "white",
                    borderRadius: "40px",
                    color: "black",
                  }}
                  placeholder="Search...."
                  onChange={(e) => setQuery(e.target.value.toLowerCase())}
                />
              </div>
            </Nav>
            {
              <Button
                style={{
                  width: "4rem",
                  height: "3rem",
                  position: "relative",
                  borderColor: "white",
                }}
                variant="outline-danger"
                className="rounded-circle"
                onClick={openCart}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 576 512"
                  fill="currentColor"
                  style={{ width: "2rem" }}
                >
                  <path d="M96 0C107.5 0 117.4 8.19 119.6 19.51L121.1 32H541.8C562.1 32 578.3 52.25 572.6 72.66L518.6 264.7C514.7 278.5 502.1 288 487.8 288H170.7L179.9 336H488C501.3 336 512 346.7 512 360C512 373.3 501.3 384 488 384H159.1C148.5 384 138.6 375.8 136.4 364.5L76.14 48H24C10.75 48 0 37.25 0 24C0 10.75 10.75 0 24 0H96zM128 464C128 437.5 149.5 416 176 416C202.5 416 224 437.5 224 464C224 490.5 202.5 512 176 512C149.5 512 128 490.5 128 464zM512 464C512 490.5 490.5 512 464 512C437.5 512 416 490.5 416 464C416 437.5 437.5 416 464 416C490.5 416 512 437.5 512 464z" />
                </svg>

                <div
                  className="rounded-circle bg-danger d-flex justify-content-center 
                align-items-center"
                  style={{
                    color: "white",
                    width: "1.5rem",
                  }}
                >
                  {cartquantity}
                </div>
              </Button>
            }
          </Container>
        </Navbar>
      </div>

      <div>
        <Carousel>
          <Carousel.Item interval={2000}>
            <img src={display} alt="First slide" style={{ height: "484px" }} />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={2000}>
            <img
              className="d-block w-100"
              src={iphone}
              alt="Second slide"
              style={{ height: "484px" }}
            />

            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={2000}>
            <img
              className="d-block w-100"
              src={pc}
              alt="Third slide"
              style={{ height: "484px" }}
            />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>

      <div>
        <Container>
          <h3 style={{ marginTop: "80px" }}> Coming soon Product's</h3>
        </Container>
      </div>
      <div style={{ display: "flex", marginTop: "30px" }}>
        <div>
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" style={{ height: "190px" }} src={tvv} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>

        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" src={earphone} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify`
              </Button>
            </Card.Body>
          </Card>
        </div>

        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" src={Shirts} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>

        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" src={cover} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>

      <div style={{ display: "flex", marginTop: "40px" }}>
        <div>
          <Card style={{ width: "18rem" }}>
            <Card.Img
              variant="top"
              src={download}
              style={{ height: "194px" }}
            />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>

        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" src={botel} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>

        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" src={car} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>
        <div>
          <Card style={{ width: "18rem", marginLeft: "50px" }}>
            <Card.Img variant="top" style={{ height: "190px" }} src={images} />
            <Card.Body>
              <Button
                variant="outline-success"
                style={{ borderRadius: "20px" }}
                className="w-100"
                onClick={() => HandleShow()}
              >
                Notify
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>

      <Container>
        <h3
          style={{
            fontWeight: "700",
            marginTop: "100px",
            marginBottom: "30px",
          }}
        >
          Todays Best Deals For You
        </h3>
      </Container>

      <Stack>
        <Row>
          {items
            .filter((asd) => asd.name.toLowerCase().includes(query))
            .map((Itm) => (
              <Col key={Itm.id} style={{ marginTop: "30px" }}>
                <Card
                  style={{
                    width: "18rem",
                    marginBottom: "15px",
                    paddingBottom: "10px",
                    color: "black",
                  }}
                >
                  <Card.Img variant="top" src={Itm.imgUrl} />

                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="dflex justify-content-space-between align-item-baseline mb-2">
                      <div style={{ fontSize: "15px" }}>{Itm.name}</div>
                      <div style={{ fontSize: "13px" }}>{Itm.price}</div>
                      <img
                        src={Star}
                        style={{ width: "4rem", paddingTop: "10px" }}
                        alt=""
                      />
                    </Card.Title>
                    <div className="mt-auto">
                      {getItemQuantity(Itm.id) === 0 ? (
                        <Button
                          variant="outline-success"
                          className="w-50"
                          style={{ borderRadius: "30px"}}
                          onClick={() => incresscartQuantity(Itm.id)}
                        >
                          Add To Cart
                        </Button>   
                      ) : (
                        <div
                          className="d-flex align-items-center flex-column"
                          style={{ gap: ".5rem" }}
                        >
                          <div
                            className="d-flex align-items-center justify-content-center"
                            style={{ gap: ".5rem" }}
                          >
                            <Button
                              onClick={() => decresscartQuantity(Itm.id)}
                              style={{
                                marginRight: "95px",
                                border: "none",
                                backgroundColor: "hsl(0, 0%, 94%)",
                                color: "black",
                                fontSize: "10px",
                                borderRadius: "20px",
                              }}
                            >
                              -
                            </Button>
                            <div>
                              <span className="fw-4 fs-5">
                                {getItemQuantity(Itm.id)}
                              </span>
                            </div>
                            <Button
                              onClick={() => incresscartQuantity(Itm.id)}
                              style={{
                                marginLeft: "95px",
                                border: "none",
                                backgroundColor: "hsl(0, 0%, 94%)",
                                color: "black",
                                fontSize: "10px",
                                borderRadius: "25px",
                              }}
                            >
                            +
                            </Button>
                          </div>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => removeFromCart(Itm.id)}
                            style={{
                              paddingLeft: "110px",
                              paddingRight: "110px",
                              borderRadius: "20px",
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
        </Row>
      </Stack>
    </>
  );
};

export default Store;
