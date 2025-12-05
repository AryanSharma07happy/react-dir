import {Container,Row,Col} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
function Home() {
    return(
        <>
        <Container fluid="lg" className='border border-3 border-dark mt-3'>
            <Row style={{minHeight:"100px"}}>
                <Col className='bg-success'>Column1 </Col>
                <Col className='bg-primary'>Column2 </Col>
            </Row>
            <Row className='mt-3' style={{minHeight:"100px"}}>
                <Col className='bg-success' md={8} lg={6}>Column1 </Col>
                <Col className='bg-primary' md={4} lg={6}>Column2 </Col>
            </Row>
            <Row className='mt-3' style={{minHeight:"100px"}}>
                <Col className='bg-success' md={3} lg={6}>Column1 </Col>
                <Col className='bg-primary' md={3} lg={6}>Column2 </Col>
                <Col className='bg-danger' md={3} lg={6}>Column3 </Col>
                <Col className='bg-secondary' md={3} lg={6}>Column4 </Col>
            </Row>
            <Row className='mt-3' style={{minHeight:"100px"}}>
                <Col className='bg-success' md={8} lg={6}>Column1 </Col>
                <Col className='bg-primary' md={4} >Column2 </Col>
            </Row>
        </Container>
        </>
    )
}
export default Home;