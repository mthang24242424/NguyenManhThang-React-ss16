import { Component } from 'react';
import './ProductCard.css';

interface Product {
  name: string;
  price: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

class ProductCard extends Component<ProductCardProps> {
  render() {
    const { product, onAddToCart } = this.props;
    return (
      <div className="product-card">
        <img src={product.image} alt={product.name} />
        <h4>{product.name}</h4>
        <p>{product.price.toLocaleString()} đ</p>
        <button onClick={onAddToCart}>Thêm vào giỏ hàng</button>
      </div>
    );
  }
}

export default ProductCard;
