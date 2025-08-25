import { Component } from "react";

interface State {
  isLoggedIn: boolean;
  content: boolean
}

export default class Bai2 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isLoggedIn: false,
      content: false
    };
  }

  handleChange = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
    this.setState({content: !this.state.content})
  };

  render() {
    return (
      <div>
        <div onClick={this.handleChange}>{this.state.content ? "Xin chào, User" : "Vui lòng đăng nhập để tiếp tục"}</div>
        <button onClick={this.handleChange}>
          {this.state.isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
