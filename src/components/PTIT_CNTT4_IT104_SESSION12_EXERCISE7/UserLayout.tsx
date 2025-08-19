import React from 'react'
import Header from './Header'
import Navbar from './Navbar'
import Menu from './Menu'
import Main from './Main'
import Article from './Article'

export default function UserLayout() {
  return (
    <div>
        <Header/>
        <Navbar/>
        <div style={{
            display: 'flex',
            height: '400px'
        }}> 
            <Menu/>
            <Main/>
            <Article/>
        </div>
    </div>
  )
}
