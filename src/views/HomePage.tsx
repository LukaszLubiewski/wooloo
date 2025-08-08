import { advertisementsCollection } from "../firebase/collections";
import { getDocs, where, query } from "firebase/firestore";
import { useState, useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import ProductTile from "../components/ProductTile";

export interface AdvertisementType{
    id: string;
    category: string;
    description: string;
    price: string;
    title: string;
    user_id: string;
    created_at: {
        seconds: number;
    };
    negotiate: boolean;
    images: string[],
    active: boolean,
    sold_to: string | null
}

const HomePage = () => {
    const [advertisements, setAdvertisements] = useState<AdvertisementType[]>([])

    useEffect(() => {
        getDocs(query(advertisementsCollection, where('active', '==', true))).then(docs => setAdvertisements(docs.docs.map(item => ({...item.data(), id: item.id} as AdvertisementType))))

    }, []);

    return (
        <Container className="mt-5 mb-5">
            <Row>
                {advertisements.map(advertisement => <Col lg={3} md={4} sm={6} xs={12} key={advertisement.id}><ProductTile advertisement={advertisement} /></Col>)}
            </Row>       
        </Container>

       
    )
}

export default HomePage;