// Navbar.tsx
import { Component } from "react";
import "./Navbar.css";

interface NavbarProps {
  cartCount: number;
  onCartToggle: () => void;
}

class Navbar extends Component<NavbarProps> {
  render() {
    const { cartCount, onCartToggle } = this.props;
    return (
      <nav className="navbar">
        <div className="navbar-links">
          <a href="#">Trang chủ</a>
          <a href="#">Danh sách sản phẩm</a>
        </div>
        <div className="navbar-cart" onClick={onCartToggle} style={{ cursor: "pointer" }}>
          <span>🛒{cartCount}</span>
        </div>
      </nav>
    );
  }
}

export default Navbar;
