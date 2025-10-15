import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <div>
      <Navbar className="bg-info">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://i.pinimg.com/originals/14/bd/f7/14bdf7aa1794bc0a9965bbff73deefe2.gif"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            Automatic Counter
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
