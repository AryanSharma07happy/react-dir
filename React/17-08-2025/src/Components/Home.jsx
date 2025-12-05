import MyCarousel   from "../MyCarosel";
import {Container,Row,Col} from 'react-bootstrap';
function Home() {
    return(
        <>
        <Container fluid>
            <Row>
                <Col>
                  <MyCarousel />
                </Col>
            </Row>
        </Container>
        </>
           
    )
}
export default Home;
