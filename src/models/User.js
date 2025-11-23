import { db } from '../config/firebase';
import { doc, getDoc, setDoc, updateDoc, collection, getDocs } from 'firebase/firestore';

class User {
    constructor(data) {
        this.uid = data.uid;
        this.email = data.email;
        this.username = data.username;
        this.photoURL = data.photoURL;
        this.isAdmin = data.isAdmin || false;
        this.createdAt = data.createdAt;
    }

    static async findById(uid) {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return new User({ uid: docSnap.id, ...docSnap.data() });
        }
        return null;
    }

    static async findAll() {
        const querySnapshot = await getDocs(collection(db, 'users'));
        const users = [];
        querySnapshot.forEach((doc) => {
            users.push(new User({ uid: doc.id, ...doc.data() }));
        });
        return users;
    }

    static async create(uid, data) {
        await setDoc(doc(db, 'users', uid), {
            ...data,
            createdAt: new Date().toISOString(),
            isAdmin: false, // Default to false
        });
        return new User({ uid, ...data });
    }

    static async update(uid, data) {
        const docRef = doc(db, 'users', uid);
        await updateDoc(docRef, data);
    }
}

export default User;
