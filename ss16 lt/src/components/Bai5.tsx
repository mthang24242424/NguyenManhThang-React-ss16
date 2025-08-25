import { Component } from "react";
import "./Bai5.css";

interface Info {
  name: string;
  email: string;
  age: number;
  error: string;
  submitted: boolean;
}

export default class Bai5 extends Component<object, Info> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: 0,
      error: "",
      submitted: false,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = event.target;
  this.setState({
    [name]: name === "age" ? Number(value) : value,
  } as unknown as Pick<Info, "name" | "email" | "age">);
};


  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const { email, age } = this.state;

    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }

    if (age < 0) {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }
    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: 0,
      error: "",
      submitted: false,
    });
  };

  render() {
    const { error, submitted, name, email, age } = this.state;

    return (
      <div className="form">
        <form onSubmit={this.handleSubmit}>
          <div className="title">Nhập thông tin người dùng</div> <br />
          <input type="text" name="name" placeholder="Họ tên" onChange={this.handleChange}/>
          <br />
          <input type="text" name="email" placeholder="Email" onChange={this.handleChange}/>
          <br />
          <input type="number" name="age" placeholder="Tuổi" onChange={this.handleChange}/>
          <br />
          <div className="divBtn">
            <button type="submit" className="btnSubmit">Gửi</button>
            <button type="button" className="btnDelete" onClick={this.handleReset}>Xóa tất cả</button>
          </div>
          {error && <div className="check">{error}</div>}
        </form>
        {submitted && !error && (
          <div>
            <h3>Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
