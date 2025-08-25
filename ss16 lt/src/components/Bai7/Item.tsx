// Item.tsx
import { Component } from "react";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

interface CartItem {
  name: string;
  quantity: number;
  image: string;
  price: number;
}

interface Product {
  name: string;
  price: number;
  image: string;
}

interface State {
  cartItems: CartItem[];
  products: Product[];
  isCartVisible: boolean;
}

class Item extends Component<object, State> {
  state: State = {
    cartItems: [],
    isCartVisible: false,
    products: [
      { name: "Điện thoại Samsung Galaxy", price: 20000000, image: "https://tse1.mm.bing.net/th/id/OIP.n9zGaemTtMEbPSmVDLi8cwHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại iPhone14 Promax", price: 20500000, image: "https://tse2.mm.bing.net/th/id/OIP.VQtcPAzkeVoO22VGUo3AbAHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại Samsung Galaxy", price: 21000000, image: "https://tse3.mm.bing.net/th/id/OIP.xCqIKzrEfo30PkQnLnJSgwHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại iPhone11 Promax", price: 21500000, image: "https://tse4.mm.bing.net/th/id/OIP.lNeZztIjL3RGIWZDkihuggHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại Samsung Galaxy", price: 22000000, image: "https://tse4.mm.bing.net/th/id/OIP.1LOWyWOSZgR3mZytWylPqQHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại Samsung Galaxy", price: 22500000, image: "https://tse3.mm.bing.net/th/id/OIP.si8IhoxYXdPN88-Y9KSjAQHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại Oppo A9", price: 23000000, image: "https://tse3.mm.bing.net/th/id/OIP.cnhAWB6z1c2S1x-fDAfayQHaHa?pid=Api&P=0&h=180" },
      { name: "Điện thoại Oppo V5", price: 23500000, image: "https://tse4.mm.bing.net/th/id/OIP.Q8Zn4a5ta1skPGttct-JJAHaE8?pid=Api&P=0&h=180" },
    ]
  };

  handleAddToCart = (product: Product) => {
    this.setState((prevState) => {
      const existingItem = prevState.cartItems.find(item => item.name === product.name);
      if (existingItem) {
        return {
          cartItems: prevState.cartItems.map(item =>
            item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
          )
        };
      }
      return {
        cartItems: [...prevState.cartItems, { ...product, quantity: 1 }]
      };
    });
  };

  calculateTotal = () => {
    const { cartItems } = this.state;
    return cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  };

  handleToggleCart = () => {
    this.setState(prev => ({ isCartVisible: !prev.isCartVisible }));
  };

  render() {
    const { cartItems, products, isCartVisible } = this.state;
    const total = this.calculateTotal();

    return (
      <div>
        <title>Item</title>
        <Navbar
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onCartToggle={this.handleToggleCart}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            padding: "20px",
          }}
        >
          {products.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              onAddToCart={() => this.handleAddToCart(product)}
            />
          ))}
        </div>
        {isCartVisible && <Cart items={cartItems} total={total} />}
      </div>
    );
  }
}

export default Item;
