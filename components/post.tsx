import { StyleSheet, Text, View, Pressable, Alert, Modal, TextInput, TouchableOpacity, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { likePost, unlikePost, deletePost, updatePost } from '../api/api';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

type PostInfo = {
  content: string;
  username: string;
  likes: number[];
  userId: number;
  id: number;
  currUserId: number;
  token: string;
  onPostDeleted?: () => void;
  onPostUpdated?: () => void;
  showActions?: boolean; 
}

export const Post = ({ content, username, likes, userId, id, currUserId, token, onPostDeleted, onPostUpdated, showActions = false }: PostInfo) => {
  const navigation = useNavigation();
  const initial = username ? username.charAt(0).toUpperCase() : "?";
  
  const isLikedInitial = likes.includes(currUserId);
  const isOwnPost = userId === currUserId;
  const canShowActions = showActions && isOwnPost;
  
  const [liked, setLiked] = useState(isLikedInitial);
  const [likeCount, setLikeCount] = useState(likes.length);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editContent, setEditContent] = useState(content);

  useEffect(() => {
    const isLikedServer = likes.includes(currUserId);
    setLiked(isLikedServer);
    setLikeCount(likes.length);
  }, [likes, currUserId]);

  const toggleLike = async () => {
    const prevLiked = liked;
    const prevCount = likeCount;

    if (liked) {
      setLiked(false);
      setLikeCount(prev => prev - 1);
      try {
        await unlikePost(id, token);
      } catch (e) {
        setLiked(prevLiked);
        setLikeCount(prevCount);
      }
    } else {
      setLiked(true);
      setLikeCount(prev => prev + 1);
      try {
        await likePost(id, token);
      } catch (e) {
        setLiked(prevLiked);
        setLikeCount(prevCount);
      }
    }
  };
  
  const handleAvatarPress = () => {
    if (userId === currUserId) {
      navigation.navigate('Profile');
    } else {
      navigation.navigate('UserProfile', { 
        userId: userId,
        username: username 
      });
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete post',
      'Are you sure you want to delete this post?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletePost(id, token);
              Alert.alert('Éxito', 'Deleted post');
              if (onPostDeleted) {
                onPostDeleted();
              }
            } catch (error) {
              Alert.alert('Error', 'The post could not be deleted');
              console.error('Error deleting post:', error);
            }
          }
        }
      ]
    );
  };

  const handleEdit = () => {
    setEditContent(content);
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    if (editContent.trim().length === 0) {
      Alert.alert('Error', 'The content cannot be empty.');
      return;
    }

    try {
      await updatePost(id, editContent, token);
      Alert.alert('Success', 'Updated post');
      setShowEditModal(false);
      if (onPostUpdated) {
        onPostUpdated();
      }
    } catch (error) {
      Alert.alert('Error', 'The post could not be updated');
      console.error('Error updating post:', error);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.usernameTitle}>{username}</Text>
        {canShowActions && (
          <View style={styles.actionsContainer}>
            <TouchableOpacity onPress={handleEdit} style={styles.actionButton}>
              <Image source={require('../assets/edit.png')} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
              <Image source={require('../assets/Trash.png')} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.bodyContainer}>
        <Pressable style={styles.avatar} onPress={handleAvatarPress}>
          <Text style={styles.avatarText}>{initial}</Text>
        </Pressable>
        <Text style={styles.content}>{content}</Text>
      </View>
      
      <View style={styles.footer}>
        <Pressable onPress={toggleLike} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <FontAwesome 
            name={liked ? "star" : "star-o"}
            size={20} 
            color="#5E83FB" 
          />
          <Text style={styles.likesText}> {likeCount} stars</Text>
        </Pressable>
      </View>

      {/* Modal de Edición */}
      <Modal
        visible={showEditModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Post</Text>
            
            <TextInput
              style={styles.editInput}
              value={editContent}
              onChangeText={setEditContent}
              multiline
              placeholder="Write your posts..."
              placeholderTextColor="#999"
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setShowEditModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]} 
                onPress={handleSaveEdit}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  usernameTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    fontFamily: 'Manjari',
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
  },
  bodyContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FCD385',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    marginTop: 10,
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'ManjariBold',
  },
  content: {
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
    flex: 1,
    flexWrap: 'wrap',
    fontFamily: 'Manjari',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likesText: {
    fontSize: 14,
    color: '#5E83FB',
    fontWeight: '500',
    fontFamily: 'Manjari',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#81A9EE',
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: 'ManjariBold',
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#81A9EE',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Manjari',
    minHeight: 120,
    textAlignVertical: 'top',
    backgroundColor: 'rgba(170, 180, 231, 0.05)',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  saveButton: {
    backgroundColor: '#81A9EE',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Manjari',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Manjari',
  },
});

export default Post;