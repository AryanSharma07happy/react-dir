import Carousel from 'react-bootstrap/Carousel';
import image from './assets/image.png'
import imagecopy3 from './assets/imagecopy3.png'
import imagecopy2 from './assets/imagecopy2.png'

function MyCarousel() {
  return (
    <>
    <Carousel >
      <Carousel.Item>
        <img className='d-block w-100' src={image} alt="" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='d-block w-100' src={imagecopy2} alt="" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='d-block w-100' src={imagecopy3} alt="" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>

          
        </Carousel.Caption>
        
      </Carousel.Item>
      
    </Carousel>

    

    </>
    
  );
}

export default MyCarousel;