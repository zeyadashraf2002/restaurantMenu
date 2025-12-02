import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

export default function NavBar({ filterBySearch }) {
  const [searchValue, setSearchValue] = useState("");

  const onSearch = () => {
    filterBySearch(searchValue);
  };

  return (
    <Navbar expand="lg" className="navbar-custom" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#">
          <div>
            <h5 className="header">منيو مطعم</h5>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          ></Nav>

          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="ابحث عن طبق..."
              className="mx-2 search-input"
              aria-label="Search"
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />

            <Button variant="success" className="search-btn" onClick={onSearch}>
              بحث
            </Button>

          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
