// Cart.tsx
import { Component } from "react";
import "./Cart.css";

interface CartItem {
  name: string;
  quantity: number;
  image: string;
  price: number;
}

interface CartProps {
  items: CartItem[];
  total: number;
}

class Cart extends Component<CartProps> {
  render() {
    const { items, total } = this.props;
    return (
      <div className="cart">
        <h3>Cart</h3>
        <hr />
        {items.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-info">
              <p>{item.name}</p>
              <div className="cart-actions">
                <button className="btn-quantity">-</button>
                <input type="text" value={item.quantity} readOnly />
                <button className="btn-quantity">+</button>
                <button className="btn-delete">🗑</button>
              </div>
            </div>
          </div>
        ))}
        <hr />
        <p className="cart-total">Tổng tiền: {total.toLocaleString()} đ</p>
      </div>
    );
  }
}

export default Cart;
