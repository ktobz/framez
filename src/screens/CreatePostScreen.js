import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Alert, ActivityIndicator, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const CreatePostScreen = ({ navigation }) => {
    const [text, setText] = useState('');
    const [image, setImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const { user } = useAuth();

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const uploadImage = async (uri) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        const filename = uri.substring(uri.lastIndexOf('/') + 1);
        const storageRef = ref(storage, `posts/${Date.now()}_${filename}`);

        await uploadBytes(storageRef, blob);
        return await getDownloadURL(storageRef);
    };

    const handlePost = async () => {
        if (!text && !image) {
            Alert.alert('Error', 'Please add some text or an image');
            return;
        }

        setUploading(true);
        try {
            let imageUrl = null;
            if (image) {
                imageUrl = await uploadImage(image);
            }

            await addDoc(collection(db, 'posts'), {
                userId: user.uid,
                username: user.displayName,
                userPhoto: user.photoURL,
                text: text,
                imageUrl: imageUrl,
                createdAt: serverTimestamp(),
            });

            Alert.alert('Success', 'Post published!');
            setText('');
            setImage(null);
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to publish post');
        } finally {
            setUploading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="What's on your mind?"
                    multiline
                    value={text}
                    onChangeText={setText}
                />
            </View>

            {image && (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: image }} style={styles.previewImage} />
                    <TouchableOpacity style={styles.removeButton} onPress={() => setImage(null)}>
                        <Text style={styles.removeButtonText}>Remove</Text>
                    </TouchableOpacity>
                </View>
            )}

            <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
                <Text style={styles.photoButtonText}>📷 Add Photo</Text>
            </TouchableOpacity>

            <Button
                title="Post"
                onPress={handlePost}
                loading={uploading}
                style={styles.postButton}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    inputContainer: {
        marginBottom: 20,
    },
    input: {
        fontSize: 18,
        minHeight: 100,
        textAlignVertical: 'top',
    },
    imageContainer: {
        marginBottom: 20,
        alignItems: 'center',
    },
    previewImage: {
        width: '100%',
        height: 300,
        borderRadius: 12,
    },
    removeButton: {
        marginTop: 10,
        padding: 5,
    },
    removeButtonText: {
        color: '#ff3b30',
        fontSize: 14,
    },
    photoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f0f0f0',
        borderRadius: 12,
        marginBottom: 20,
    },
    photoButtonText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    postButton: {
        backgroundColor: '#007AFF',
    },
});

export default CreatePostScreen;
