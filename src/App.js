import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Name from './components/Name';
import Image from './components/Image';
import Description from './components/Description';
import Price from './components/Price';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function App() {
  return (
   <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Card.Title><Name/></Card.Title>
        <Card.Text>
          <Description/>
          <Price/>
        </Card.Text>
        <Button variant="primary">Buy it!</Button>
      </Card.Body>
    </Card>
  );
}

export default App;
