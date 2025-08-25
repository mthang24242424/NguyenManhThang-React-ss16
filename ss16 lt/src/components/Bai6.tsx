import { Component } from "react";

interface State {
  isDarkMode: boolean;
}

export default class Bai6 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false, 
    };
  }
  toggleTheme = () => {
    this.setState({ isDarkMode: !this.state.isDarkMode });
  };

  render() {
    const { isDarkMode } = this.state;

    const themeStyle = {
      backgroundColor: isDarkMode ? "#222" : "#fff",
      color: isDarkMode ? "#fff" : "#000",
      fontSize: "20px",
    };

    return (
      <div style={themeStyle}>
        <div>
          {isDarkMode ? "Chế độ Tối đang bật" : "Chế độ Sáng đang bật"}
        </div>
        <button
          onClick={this.toggleTheme}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "20px",
            backgroundColor: "#1976D2",
            color: "white"
          }}
        >
          Chuyển theme
        </button>
      </div>
    );
  }
}
