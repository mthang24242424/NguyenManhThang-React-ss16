import  { Component } from 'react'
interface Click {
    count: number
}
export default class Bai4 extends Component<object,Click> {
    constructor(props: object){
        super(props)
        this.state = {
            count: 0
        }
    }
    handleChange = () =>{
        this.setState({count: this.state.count + 1})
    }
  render() {
    return (
      <div>
        <button onClick={this.handleChange}>Click me</button>
        <div>Count: {this.state.count}</div>
      </div>
    )
  }
}
