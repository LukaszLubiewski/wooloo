import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getDocs, query, where } from "firebase/firestore";
import { advertisementsCollection } from "../firebase/collections";
import type { AdvertisementType } from "./HomePage";
import { Col, Container, Row } from "react-bootstrap";
import ProductTile from "../components/ProductTile";

const Category = () => {
    const {category} = useParams();

    const [advertisements, setAdvertisements] = useState<AdvertisementType[]>([])

    useEffect(() => {
        getDocs(query(advertisementsCollection, where('active', '==', true), where('category', '==', category))).then(docs => setAdvertisements(docs.docs.map(item => ({...item.data(), id: item.id} as AdvertisementType))))
    }, [category]);    

    return (
        <Container className="mt-5 mb-5">
            <h1 className="mb-5">Kategoria: {category}</h1>
            <Row>
                {advertisements.map(advertisement => <Col lg={3} md={4} sm={6} xs={12} key={advertisement.id}><ProductTile advertisement={advertisement} /></Col>)}
            </Row>       
        </Container>
    )
}

export default Category; 