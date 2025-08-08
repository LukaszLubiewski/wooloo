import { Badge, Card, Placeholder } from "react-bootstrap"
import type { AdvertisementType } from "../views/HomePage"
import { useState } from "react"
import placeholderImage from '../assets/images/placeholder.png';
import { Link } from "react-router-dom";
import FavoriteIcon from "./FavoriteIcon";

interface Props{
    advertisement: AdvertisementType
}

const ProductTile = ({advertisement}: Props) => {
    const [loading, setLoading] = useState<boolean>(advertisement.images.length > 0)

    return (
        <Card className="mb-4">
            {loading && <Card.Img variant="top" src={placeholderImage} style={{height: '200px', objectFit: 'cover'}} />} 
            <Link to={`/ogloszenie/${advertisement.id}`}><Card.Img style={{height: '200px', objectFit: 'cover', display: loading ? 'none' : 'block'}} onLoad={() => setLoading(false)} variant="top" src={advertisement.images.length ? advertisement.images[0] : placeholderImage} /></Link>
            <Card.Body>
                {loading 
                    ? 
                        <Placeholder as={Card.Title} animation="glow"><Placeholder xs={6} /></Placeholder> 
                    : 
                        <>
                            <Card.Title><Link to={`/ogloszenie/${advertisement.id}`}>{advertisement.title}</Link></Card.Title>
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <p className="mb-0">{parseFloat(advertisement.price) > 0 ? 'Cena: ' + advertisement.price + ' zł' : 'Za darmo'} {advertisement.negotiate && <Badge bg="success">Do negocjacji</Badge>}</p>
                                <FavoriteIcon advertisement={advertisement} />
                            </div>
                            
                        </>
                }
                {loading 
                    ? 
                        <Placeholder as={Card.Text} animation="glow">
                            <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
                            <Placeholder xs={6} /> <Placeholder xs={8} />
                        </Placeholder> 
                    : 
                        <Card.Text>{advertisement.description.length > 100 ? advertisement.description.slice(0, 100) + '...' : advertisement.description}</Card.Text>
                }             
            </Card.Body>
        </Card>
    )
}

export default ProductTile