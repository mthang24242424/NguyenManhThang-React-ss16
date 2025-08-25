import  { Component } from 'react'

export default class Bai1 extends Component {
    list = ["Toán", "Văn", "Anh", "Hóa", "Sinh"]
  render() {
    return (
      <div>
        <div>Danh sách môn học</div>
        {
        this.list.map((list)=>(
           <div>
                <button style={{width : "200px", marginBottom: "10px"}}>{list}</button> 
                <br />
           </div>
        ))
        }
      </div>
    )
  }
}
