import { create } from 'zustand';
import User from '../models/User';
import Post from '../models/Post';

const useStore = create((set, get) => ({
    users: [],
    posts: [],
    loading: false,
    error: null,

    fetchAllUsers: async () => {
        set({ loading: true, error: null });
        try {
            const users = await User.findAll();
            set({ users, loading: false });
        } catch (error) {
            set({ error: error.message, loading: false });
        }
    },

    fetchFeed: async () => {
        set({ loading: true, error: null });
        try {
            const posts = await Post.findAll();
            set({ posts, loading: false });
        } catch (error) {
            set({ error: error.message, loading: false });
        }
    },
}));

export default useStore;
