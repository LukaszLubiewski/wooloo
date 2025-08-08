import {Container, Table } from "react-bootstrap"
import {getDocs, query, where} from 'firebase/firestore'
import { advertisementsCollection } from "../firebase/collections"
import type { AdvertisementType } from "./HomePage"
import {useState, useEffect} from 'react'
import { useAuth } from "../contexts/AuthContext";

import { Link } from "react-router-dom"

const UserBuyedProducts = () => {
    const [advertisements, setAdvertisements] = useState<AdvertisementType[]>([]);

    const {user} = useAuth();

    useEffect(() => {
        getDocs(query(advertisementsCollection, where('sold_to', '==', user.uid))).then(docs => setAdvertisements(docs.docs.map(el => ({...el.data(), id: el.id} as AdvertisementType))))
    }, [])

    return (
        <Container className="mt-5 mb-5">
            <h1 className="mb-3">Twoje zakupy</h1>

            <Table striped bordered hover>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Produkt</th>
                    <th>Kategoria</th>
                    <th>Zobacz</th>
                </tr>
            </thead>
            <tbody>
                {advertisements.map((advertisement, index) => 
                    <tr key={advertisement.id}>
                        <td>{index + 1}</td>
                        <td>{advertisement.title}</td>
                        <td>{advertisement.category}</td>
                        <td>
                            <Link to={`/ogloszenie/${advertisement.id}`}>Zobacz produkt</Link>
                        </td>
                    </tr>
                )}
            </tbody>
            </Table>
        </Container>
    )
}

export default UserBuyedProducts;