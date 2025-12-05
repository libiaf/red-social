import { ImageBackground, StyleSheet, View, Text, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { getUserProfile, getUserPosts } from '../api/api';
import { Post } from '../components/post';

interface ProfileScreenProps {
  token: string;
  userId: number;
  onLogout: () => void;
}

interface UserProfile {
  id: number;
  username: string;
  follower_count: string;
  following_count: string;
  is_following: boolean;
}

interface PostData {
  id: number;
  content: string;
  created_at: string;
  updated_at: string;
  user_id: number;
  username: string;
  likes: number[];
}

export default function ProfileScreen({ token, userId, onLogout }: ProfileScreenProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      console.log('Loading profile for userId:', userId);
      const profileData = await getUserProfile(userId, token);
      console.log('Profile loaded:', profileData);
      setProfile(profileData);
      
      const postsData = await getUserPosts(userId, token);
      console.log('Posts loaded:', postsData.length);
      setPosts(postsData);
    } catch (error) {
      console.error('Error loading profile:', error);
      Alert.alert('Error', 'No se pudo cargar el perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sí', onPress: onLogout }
      ]
    );
  };

  if (loading) {
    return (
      <ImageBackground
        source={require('../assets/profileBackground.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFF" />
        </View>
      </ImageBackground>
    );
  }

  const initial = profile?.username ? profile.username.charAt(0).toUpperCase() : "?";

  return (
    <ImageBackground
      source={require('../assets/profileBackground.png')}
      style={styles.backgroundImage}
      resizeMode="cover">
      <View style={styles.container}>
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          
          <Text style={styles.profileName}>{profile?.username || 'Usuario'}</Text>
          
          <View style={styles.followsContainer}>
            <View style={styles.followItem}>
              <Text style={styles.followNumber}>{profile?.follower_count || '0'}</Text>
              <Text style={styles.followLabel}>Followers</Text>
            </View>
            <View style={styles.followItem}>
              <Text style={styles.followNumber}>{profile?.following_count || '0'}</Text>
              <Text style={styles.followLabel}>Following</Text>
            </View>
          </View>
        </View>

        <View style={styles.postsSection}>
          <Text style={styles.postTitle}>Posts</Text>
          
          {posts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No hay posts aún</Text>
            </View>
          ) : (
            <FlatList
              data={posts}
              keyExtractor={item => item.id.toString()}
              contentContainerStyle={styles.postsList}
              renderItem={({ item }) => (
                <Post
                  username={item.username}
                  content={item.content}
                  likes={item.likes}
                  userId={item.user_id}
                  id={item.id}
                  currUserId={userId}
                  token={token}
                  onPostDeleted={loadProfileData}
                  onPostUpdated={loadProfileData}
                  showActions={true}  
                />
              )}
            />
          )}
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingTop: 80,
    marginTop: 80,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  avatar: {
    width: 107,
    height: 107,
    borderRadius: 53.5,
    backgroundColor: '#FCD385',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFF2D0',
    marginBottom: 15,
  },
  avatarText: {
    marginTop: 10,
    color: 'white',
    fontSize: 45,
    fontWeight: 'bold',
    fontFamily: 'ManjariBold',
  },
  profileName: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 15,
    fontFamily: 'ManjariBold',
  },
  followsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(129, 169, 238, 0.50)',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 60,
    gap: 40,
    marginBottom: 15,
  },
  followItem: {
    alignItems: 'center',
  },
  followNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    fontFamily: 'ManjariBold',
  },
  followLabel: {
    fontSize: 14,
    color: 'white',
    fontFamily: 'Manjari',
  },
  postsSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  postTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 15,
    fontFamily: 'ManjariBold',
  },
  postsList: {
    paddingBottom: 140,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: 'Manjari',
    opacity: 0.7,
  },
});