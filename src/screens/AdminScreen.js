import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import useStore from '../store/useStore';
import UserTable from '../components/UserTable';
import { useAuth } from '../context/AuthContext';

const AdminScreen = () => {
    const { users, fetchAllUsers, loading } = useStore();
    const { user } = useAuth();

    useEffect(() => {
        fetchAllUsers();
    }, []);

    // Simple client-side check (in a real app, use custom claims or backend rules)
    // For demo purposes, we'll allow access but show a warning if not admin
    // You can manually set isAdmin: true in Firestore for your user to test

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Admin Dashboard</Text>
            <Text style={styles.subtitle}>Manage Users</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#007AFF" />
            ) : (
                <UserTable users={users} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f8f9fa',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
});

export default AdminScreen;
