import { getDoc, doc, getDocs, where, query, updateDoc } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import { firestore } from "../firebase/firebase";
import { useState, useEffect } from "react";
import type { AdvertisementType } from "./HomePage";
import { Alert, Badge, Button, Card, Carousel, Col, Container, Form, Placeholder, Row } from "react-bootstrap";
import placeholderImage from '../assets/images/placeholder.png'
import { usersCollection } from "../firebase/collections";
import { MapContainer, Marker, Popup, TileLayer  } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import 'leaflet/dist/leaflet.css';
import { CardCvcElement, CardExpiryElement, CardNumberElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useAuth } from "../contexts/AuthContext";
import FavoriteIcon from "../components/FavoriteIcon";

interface FullAdvertisement extends AdvertisementType{
    phone: string;
    city: string;
}

const Advertisement = () => {
    const stripe = useStripe();
    const elements = useElements();

    const navigate = useNavigate();
    const params = useParams();

    const {user, isLogged} = useAuth();

    const [advertisement, setAdvertisement] = useState<FullAdvertisement | null>(null);
    const [mapPosition, setMapPosition] = useState<LatLngExpression | null>(null);

    const [errors, setErrors] = useState<string>('');

    const getMapPosition = async (cityName: string) => {
        const request = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`);
        const response = await request.json();

        setMapPosition([parseFloat(response[0].lat), parseFloat(response[0].lon)])
    }

    useEffect(() => {
        getDoc(doc(firestore, 'advertisements', params.id as string)).then(doc => {
            if(!doc.exists()){
                return navigate('/nie-znaleziono');
            }
            
            getDocs(query(usersCollection, where('uid', '==', doc.data().user_id))).then(docs => {
                setAdvertisement({...doc.data(), id: doc.id, city: docs.docs[0].data().city, phone: docs.docs[0].data().phone} as FullAdvertisement);

                getMapPosition(docs.docs[0].data().city);
            })            
        })
    }, []);

    const handlePay = async (e: React.SyntheticEvent) => {
        e.preventDefault();

        if(!stripe || !elements || !elements.getElement(CardNumberElement)){
            return;
        }

        const cardNumberElement = elements.getElement(CardNumberElement);

        if(!cardNumberElement){
            return;
        }

        const {error: stripeError} = await stripe.createPaymentMethod({
            type: 'card',
            card: cardNumberElement,
            billing_details: {
                name: user.email,
                email: user.email
            }
        });

        if(stripeError){
            setErrors(stripeError.message as string);
        }
        else{
            setErrors('');

            await updateDoc(doc(firestore, 'advertisements', (advertisement as FullAdvertisement).id), {
                active: false,
                sold_to: user.uid
            });

            setAdvertisement(prev => {
                const editAdvertisement = {...prev} as FullAdvertisement;
                editAdvertisement.active = false;
                editAdvertisement.sold_to = user.uid;
                return editAdvertisement;
            })
        }
    }

    return (
        <Container className="mt-5 mb-5">
            <Row>
                <Col lg={8}>
                    {advertisement && advertisement.sold_to === user.uid && <Alert variant="success">Produkt kupiony przez Ciebie!</Alert>}
                    {advertisement && advertisement.sold_to && advertisement.sold_to !== user.uid && <Alert variant="warning">Ogłoszenie archiwalne!</Alert>}
                    <Card className="mb-4">
                        {advertisement && advertisement.images.length > 0 && 
                            <>
                                {advertisement.images.length > 1 
                                    ? 
                                        <Carousel controls={true} indicators={false}>
                                            {advertisement.images.map(image => <Carousel.Item key={image}><img style={{maxHeight: '600px', objectFit: 'cover'}} src={image} className="w-100 d-block" /></Carousel.Item>)}
                                        </Carousel>
                                    : 
                                        <Card.Img style={{maxHeight: '600px', objectFit: 'cover'}} variant="top" src={advertisement.images[0]} />
                                }
                            </>
                        }
                        {advertisement && !advertisement.images.length && <Card.Img style={{maxHeight: '600px', objectFit: 'cover'}} variant="top" src={placeholderImage} />}                        <Card.Body>
                        {!advertisement 
                            ? 
                                <Placeholder as={Card.Title} animation="glow"><Placeholder xs={6} /></Placeholder> 
                            : 
                            <>
                                <div className="text-end mb-3">
                                    <FavoriteIcon advertisement={advertisement} />
                                </div>
                                <Card.Title className="d-flex justify-content-between mb-5">
                                    {advertisement.title}
                                    <b>{parseFloat(advertisement.price) > 0 ? 'Cena: ' + advertisement.price + ' zł' : 'Za darmo'} {advertisement.negotiate && <Badge bg="success">Do negocjacji</Badge>}</b>
                                </Card.Title>
                            </>

                        }
                        {!advertisement 
                            ? 
                                <Placeholder as={Card.Text} animation="glow">
                                    <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
                                    <Placeholder xs={6} /> <Placeholder xs={8} />
                                </Placeholder> 
                            : 
                                <Card.Text>
                                    {advertisement.description}
                                </Card.Text>
                        }             
                        </Card.Body>
                    </Card>
                </Col>
                 <Col lg={4}>
                    <Card style={{ width: '18rem' }}>
                        <Card.Body>
                        <Card.Title>Sprzedający</Card.Title>
                        {!advertisement || !isLogged
                            ? 
                                <Placeholder as={Card.Text} animation="glow">
                                    {!isLogged && <>Zaloguj się aby zobaczyć dane sprzedającego! <br /><br /></>}
                                    <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
                                    <Placeholder xs={6} /> <Placeholder xs={8} />
                                </Placeholder> 
                            : 
                                <Card.Text>
                                    Miasto: <b>{advertisement.city}</b> <br />
                                    Telefon: <b>{advertisement.phone}</b>
                                </Card.Text>
                        } 
                        {mapPosition && advertisement && isLogged && 
                            <div style={{height: '300px', width: '100%'}} className="mb-4">
                                <MapContainer style={{height: '100%', width: '100%'}} center={mapPosition} zoom={13} scrollWheelZoom={false}>
                                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        <Marker position={mapPosition}>
                                            <Popup>
                                                {advertisement.city}
                                            </Popup>
                                        </Marker>                                       
                                </MapContainer>
                            </div> 
                        }
                    </Card.Body>
                    </Card>
                 </Col>
            </Row>
            {isLogged && advertisement && advertisement.user_id !== user.uid && advertisement.active && !advertisement.sold_to && 
                <form className="mb-5" onSubmit={handlePay}>
                    <h3 className="mb-3">Kup produkt</h3>
                    {errors.length > 0 && <div style={{display: 'block'}} className="mb-3 invalid-feedback">{errors}</div>}
                    <div className="mb-3">
                        <Form.Label>Podaj numer karty</Form.Label>
                        <div style={{border: '1px solid #dee2e6', padding: '10px 15px', borderRadius: '0.375rem'}}>
                            <CardNumberElement />
                        </div>
                    </div>
                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Podaj ważność karty</Form.Label>
                            <div style={{border: '1px solid #dee2e6', padding: '10px 15px', borderRadius: '0.375rem'}}>
                                <CardExpiryElement />
                            </div>
                        </Col>
                        <Col>
                            <Form.Label>Podaj kod CVC karty</Form.Label>
                            <div style={{border: '1px solid #dee2e6', padding: '10px 15px', borderRadius: '0.375rem'}}>
                                <CardCvcElement />
                            </div>
                        </Col>
                    </Row>
                    <Button type="submit">Kup i zapłać</Button>
                </form>
            }
        </Container>
    )

}

export default Advertisement;