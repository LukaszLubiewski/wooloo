import {doc, getDoc} from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import {useState, useEffect} from 'react'
import { firestore } from '../firebase/firebase';
import type { AdvertisementType } from './HomePage';
import ProductTile from '../components/ProductTile';
import { Col, Container, Row } from 'react-bootstrap';

const Favorites = () => {
    const {user}  = useAuth();

    const [advertisements, setAdvertisements] = useState<AdvertisementType[]>([])

    useEffect(() => {
        const getFavorites = async () => {
            if(!user.favorites.length){
                return;
            }
            setAdvertisements((await Promise.all(user.favorites.map(el => getDoc(doc(firestore, 'advertisements', el))))).filter(snapshot => snapshot.exists()).map(snapshot => ({...snapshot.data(), id: snapshot.id})) as AdvertisementType[])
        }

        getFavorites();
    }, [user]);

    if(!user.favorites.length){
        return (
             <Container className="mt-5 mb-5">
                <h1>Nie polubiłeś żadnego ogłoszenia!</h1>
             </Container>
        )
    }

    return (
        <Container className="mt-5 mb-5">
            <Row>
                {advertisements.map(advertisement => <Col lg={3} md={4} sm={6} xs={12} key={advertisement.id}><ProductTile advertisement={advertisement} /></Col>)}
            </Row>       
        </Container>
    )
}

export default Favorites;