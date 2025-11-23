import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { formatDistanceToNow } from 'date-fns';

const PostCard = ({ post }) => {
    const { username, userPhoto, imageUrl, text, createdAt } = post;

    let timeAgo = '';
    if (createdAt) {
        // Handle Firestore timestamp or ISO string
        const date = createdAt.toDate ? createdAt.toDate() : new Date(createdAt);
        timeAgo = formatDistanceToNow(date, { addSuffix: true });
    }

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Image
                    source={{ uri: userPhoto || 'https://via.placeholder.com/50' }}
                    style={styles.avatar}
                />
                <View>
                    <Text style={styles.username}>{username || 'Anonymous'}</Text>
                    <Text style={styles.timestamp}>{timeAgo}</Text>
                </View>
            </View>

            {text ? <Text style={styles.text}>{text}</Text> : null}

            {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.postImage} resizeMode="cover" />
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        marginBottom: 15,
        borderRadius: 16,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        marginHorizontal: 15,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: '#eee',
    },
    username: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#333',
    },
    timestamp: {
        color: '#888',
        fontSize: 12,
    },
    text: {
        fontSize: 15,
        lineHeight: 22,
        color: '#333',
        marginBottom: 10,
    },
    postImage: {
        width: '100%',
        height: 250,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
});

export default PostCard;
