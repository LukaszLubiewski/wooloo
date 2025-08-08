import { Container } from "react-bootstrap"
import notFoundImage from '../assets/images/not_found.jpg';

const NotFound = () => {
    return (
        <Container className="mt-5 mb-5">
            <img src={notFoundImage} style={{width: '100%'}}/>
        </Container>
    )
}

export default NotFound;