import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const UserTable = ({ users }) => {
    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <View style={styles.cellImage}>
                <Image
                    source={{ uri: item.photoURL || 'https://via.placeholder.com/40' }}
                    style={styles.avatar}
                />
            </View>
            <Text style={[styles.cell, styles.cellName]}>{item.username}</Text>
            <Text style={[styles.cell, styles.cellEmail]}>{item.email}</Text>
            <Text style={[styles.cell, styles.cellRole]}>{item.isAdmin ? 'Admin' : 'User'}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.headerText, styles.cellImage]}>Avatar</Text>
                <Text style={[styles.headerText, styles.cellName]}>Username</Text>
                <Text style={[styles.headerText, styles.cellEmail]}>Email</Text>
                <Text style={[styles.headerText, styles.cellRole]}>Role</Text>
            </View>
            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={item => item.uid}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#eee',
    },
    header: {
        flexDirection: 'row',
        backgroundColor: '#f0f0f0',
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    headerText: {
        fontWeight: 'bold',
        color: '#333',
        fontSize: 14,
    },
    row: {
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
        alignItems: 'center',
    },
    cell: {
        fontSize: 14,
        color: '#555',
    },
    cellImage: {
        width: 50,
        alignItems: 'center',
    },
    cellName: {
        flex: 1,
        paddingHorizontal: 5,
    },
    cellEmail: {
        flex: 1.5,
        paddingHorizontal: 5,
    },
    cellRole: {
        width: 60,
        textAlign: 'center',
    },
    avatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
    },
});

export default UserTable;
