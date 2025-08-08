import Router from "./router/Router"
import { useAuth } from "./contexts/AuthContext"
import Spinner from 'react-bootstrap/Spinner';
import { Container } from "react-bootstrap";

function App() {
  const {initialLoadingEnded} = useAuth();

  if(!initialLoadingEnded){
    return (
      <Container fluid className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
    </Container>
    )
  }

  return (
    <>
        <Router />
    </>
  )
}

export default App
