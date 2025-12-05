import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Card() {
  return (
    <div className="card shadow-sm" style={{ width: '24rem' }}>
      <div className="card-body">
        <span className="badge bg-warning text-dark small">Most Popular</span>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <h2 className="h3 fw-bold mb-0">Premium</h2>
          <span className="fs-5">$29/mo</span>
        </div>

        <ul className="list-unstyled mt-4 small">
          <li>
            <i className="bi bi-check-lg text-success me-2"></i>
            <span>High-resolution image generation</span>
          </li>
          <li>
            <i className="bi bi-check-lg text-success me-2"></i>
            <span>Customizable style templates</span>
          </li>
          <li>
            <i className="bi bi-check-lg text-success me-2"></i>
            <span>Batch processing capabilities</span>
          </li>
          <li>
            <i className="bi bi-check-lg text-success me-2"></i>
            <span>AI-driven image enhancements</span>
          </li>
          <li className="text-muted">
            <i className="bi bi-check-lg me-2"></i>
            <span className="text-decoration-line-through">Seamless cloud integration</span>
          </li>
          <li className="text-muted">
            <i className="bi bi-check-lg me-2"></i>
            <span className="text-decoration-line-through">Real-time collaboration tools</span>
          </li>
        </ul>

        <div className="mt-4">
          <button className="btn btn-primary w-100">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default Card;
