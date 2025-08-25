import { Component } from 'react'
import './Bai3.css'
export default class Bai3 extends Component {
  render() {
    return (
      <div>
        <button style={{background: "#0D6EFD"}} className='btnb3'>Primary</button>
        <button style={{background: "#6C757D"}} className='btnb3'>Secondary</button>
        <button style={{background: "#198754"}} className='btnb3'>Success</button>
        <button style={{background: "#FFC107"}} className='btnb3'>Warning</button>
        <button style={{background: "#DC3545"}} className='btnb3'>Danger</button>
        <button style={{background: "#0DCAF0"}} className='btnb3'>Info</button>
        <button style={{background: "#F8F9FA"}} className='btnb3'>Light</button>
        <button style={{background: "#212529"}} className='btnb3'>Dark</button>
      </div>
    )
  }
}
