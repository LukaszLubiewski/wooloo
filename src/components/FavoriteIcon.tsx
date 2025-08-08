import { IoMdHeart, IoIosHeartEmpty } from "react-icons/io";
import type { AdvertisementType } from "../views/HomePage";
import { useAuth } from "../contexts/AuthContext";
import { updateDoc, doc } from "firebase/firestore";
import { firestore } from "../firebase/firebase";

interface Props{
    advertisement: AdvertisementType
}

const FavoriteIcon = ({advertisement}: Props) => {
    const {user, setUser, isLogged} = useAuth();

    const updateFavorites =  async (newFavorites: string[]) => {
        await updateDoc(doc(firestore, 'users', user.id), {
            favorites: newFavorites
        })

        setUser(prev => ({
            ...prev,
            favorites: newFavorites
        }))
    }

    const addToFavorites = async () => {
        if(user.favorites.indexOf(advertisement.id) !== -1){
            return;
        }

        await updateFavorites([...user.favorites, advertisement.id])        
    }

    const removeFromFavorites = async () => {
        if(user.favorites.indexOf(advertisement.id) === -1){
            return;
        }

        await updateFavorites(user.favorites.filter(item => item !== advertisement.id))
    }

    if(advertisement.user_id === user.uid || !isLogged){
        return null;
    }

    if(user.favorites.indexOf(advertisement.id) !== -1){
        return <IoMdHeart style={{cursor: 'pointer', color: 'red'}} onClick={removeFromFavorites}/>
    }

    return <IoIosHeartEmpty style={{cursor: 'pointer', color: 'red'}} onClick={addToFavorites}/>
}

export default FavoriteIcon;