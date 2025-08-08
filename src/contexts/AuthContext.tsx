import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { createContext, useState, useContext, useEffect } from "react";
import { auth } from "../firebase/firebase";
import {query, where, getDocs} from 'firebase/firestore';
import { usersCollection } from "../firebase/collections";


interface User {
    email: string,
    city: string,
    phone: string,
    uid: string
    id: string;
    favorites: string[]
}

interface ContextValues{
    user: User,
    isLogged: boolean,
    initialLoadingEnded: boolean,
    setUser: React.Dispatch<React.SetStateAction<User>>,
    setIsLogged: React.Dispatch<React.SetStateAction<boolean>>,
    setInitialLoadingEnded: React.Dispatch<React.SetStateAction<boolean>>,
}

const AuthContext = createContext<ContextValues>({
    user: {
        email: '',
        city: '',
        phone: '',
        uid: '',
        id: '',
        favorites: []
    },
    isLogged: false,
    initialLoadingEnded: false,
    setUser: () => {},
    setIsLogged: () => {},
    setInitialLoadingEnded: () => {}
})

interface Props{
    children: React.ReactNode
}

const AuthContextProvider = ({children}: Props) => {
    const [user, setUser] = useState<User>({
        email: '',
        city: '',
        phone: '',
        uid: '',
        id: '',
        favorites: []
    })

    const [isLogged, setIsLogged] = useState<boolean>(false);
    const [initialLoadingEnded, setInitialLoadingEnded] = useState<boolean>(false);
    
    useEffect(() => {
        onAuthStateChanged(auth, async (user) => {
            if(user){
                setIsLogged(true)
                const firestoreUsers = (await getDocs(query(usersCollection, where('uid', '==', user.uid)))).docs;
                const firestoreUser = {...firestoreUsers[0].data(), id: firestoreUsers[0].id} as User;


                setUser({
                    email: user.email as string,
                    city: firestoreUser.city,
                    phone: firestoreUser.phone,
                    uid: firestoreUser.uid,
                    id: firestoreUser.id,
                    favorites: firestoreUser.favorites ? firestoreUser.favorites : []
                })
            }
            else{
                setUser({
                    email: '',
                    city: '',
                    phone: '',
                    uid: '',
                    id: '',
                    favorites: []
                })
                setIsLogged(false);
            }

            if(!initialLoadingEnded){
                setInitialLoadingEnded(true);
            }
        })
    }, [])

    return (
        <AuthContext.Provider value={{user, isLogged, initialLoadingEnded, setUser, setIsLogged, setInitialLoadingEnded}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider;

export const useAuth = () => {
    const {user, isLogged, initialLoadingEnded, setUser, setIsLogged} = useContext(AuthContext);

    const logout = async () => {
        await signOut(auth);
        setUser({
            email: '',
            city: '',
            phone: '',
            uid: '',
            id: '',
            favorites: []
        })
        setIsLogged(false);
    }

    return {user, isLogged, setUser, setIsLogged, initialLoadingEnded, logout};
}