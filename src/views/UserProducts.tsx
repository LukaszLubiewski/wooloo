import {Badge, Container, Table, Button } from "react-bootstrap"
import {getDocs, query, where, deleteDoc, doc} from 'firebase/firestore'
import { advertisementsCollection } from "../firebase/collections"
import type { AdvertisementType } from "./HomePage"
import {useState, useEffect} from 'react'
import { useAuth } from "../contexts/AuthContext";
import { ref, deleteObject } from "firebase/storage";
import { firestore, storage } from "../firebase/firebase"

const UserProducts = () => {
    const [advertisements, setAdvertisements] = useState<AdvertisementType[]>([]);

    const {user} = useAuth();

    useEffect(() => {
        getDocs(query(advertisementsCollection, where('user_id', '==', user.uid))).then(docs => setAdvertisements(docs.docs.map(el => ({...el.data(), id: el.id} as AdvertisementType))))
    }, [])

    const handleDeleteAdvertisement = async (advertisement: AdvertisementType) => {
        if(advertisement.images.length > 0){
            console.log(advertisement.images)

            for(let i = 0; i < advertisement.images.length; i++){
                const imageRef = ref(storage, advertisement.images[i]);
                await deleteObject(imageRef)
            }
        }

         await deleteDoc(doc(firestore, 'advertisements', advertisement.id))

        setAdvertisements(prev => prev.filter(item => item.id !== advertisement.id))
    }

    return (
        <Container className="mt-5 mb-5">
            <h1 className="mb-3">Twoja sprzedaż</h1>

            <Table striped bordered hover>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Produkt</th>
                    <th>Kategoria</th>
                    <th>Sprzedany?</th>
                    <th>Usuń</th>
                </tr>
            </thead>
            <tbody>
                {advertisements.map((advertisement, index) => 
                    <tr key={advertisement.id}>
                        <td>{index + 1}</td>
                        <td>{advertisement.title}</td>
                        <td>{advertisement.category}</td>
                        <td>
                           {advertisement.sold_to ? <Badge bg="success">Tak</Badge> : <Badge bg="warning" text="dark">Nie</Badge>} 
                        </td>
                        <td>
                            <Button variant="danger" onClick={() => handleDeleteAdvertisement(advertisement)}>Usuń</Button>
                        </td>
                    </tr>
                )}
            </tbody>
            </Table>
        </Container>
    )
}

export default UserProducts;