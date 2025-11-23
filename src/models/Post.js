import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, where } from 'firebase/firestore';

class Post {
    constructor(data) {
        this.id = data.id;
        this.userId = data.userId;
        this.username = data.username;
        this.userPhoto = data.userPhoto;
        this.text = data.text;
        this.imageUrl = data.imageUrl;
        this.createdAt = data.createdAt;
    }

    static async create(data) {
        const docRef = await addDoc(collection(db, 'posts'), {
            ...data,
            createdAt: serverTimestamp(),
        });
        return docRef.id;
    }

    static async findAll() {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const posts = [];
        querySnapshot.forEach((doc) => {
            posts.push(new Post({ id: doc.id, ...doc.data() }));
        });
        return posts;
    }

    static async findByUser(userId) {
        const q = query(
            collection(db, 'posts'),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const posts = [];
        querySnapshot.forEach((doc) => {
            posts.push(new Post({ id: doc.id, ...doc.data() }));
        });
        return posts;
    }
}

export default Post;
