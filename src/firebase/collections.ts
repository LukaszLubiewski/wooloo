import {firestore} from './firebase'
import { collection } from 'firebase/firestore'

export const usersCollection = collection(firestore, 'users');
export const advertisementsCollection = collection(firestore, 'advertisements');