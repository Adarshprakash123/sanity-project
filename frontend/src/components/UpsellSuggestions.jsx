import './UpsellSuggestions.css';

const UpsellSuggestions = ({ product, onClose, onAddToCart }) => {
  const upsellProducts = product.upsellProducts || [];

  return (
    <div className="upsell-modal-overlay" onClick={onClose}>
      <div className="upsell-modal" onClick={(e) => e.stopPropagation()}>
        <div className="upsell-header">
          <h2>{product.name}</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <div className="product-details">
          <p className="product-description">{product.description}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>

        {upsellProducts.length > 0 ? (
          <div className="upsell-section">
            <h3>You might also like:</h3>
            <div className="upsell-grid">
              {upsellProducts.map((upsell) => (
                <div key={upsell._id} className="upsell-card">
                  <h4>{upsell.name}</h4>
                  <p>{upsell.description}</p>
                  <p className="upsell-price">${upsell.price.toFixed(2)}</p>
                  <button
                    onClick={() => {
                      onAddToCart(upsell);
                      onClose();
                    }}
                    className="btn-add-upsell"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="no-upsells">
            <p>No upsell suggestions available for this product.</p>
          </div>
        )}

        <div className="upsell-actions">
          <button onClick={onClose} className="btn-close">Close</button>
        </div>
      </div>
    </div>
  );
};

export default UpsellSuggestions;

