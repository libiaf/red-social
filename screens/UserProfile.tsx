import { ImageBackground, StyleSheet, View, Text, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { getUserProfile, getUserPosts, followUser, unfollowUser } from '../api/api';
import { Post } from '../components/post';
import BackButton from '../components/backButton';

interface UserProfileProps {
  route: {
    params: {
      userId: number;
      username?: string;
    };
  };
  token: string;
  userId: number;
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

export default function UserProfile({ route, token, userId }: UserProfileProps) {
  const { userId: profileUserId } = route.params;
  
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      
      const profileData = await getUserProfile(profileUserId, token);
      setProfile(profileData);
      
      const postsData = await getUserPosts(profileUserId, token);
      setPosts(postsData);
    } catch (error) {
      console.error('Error loading profile:', error);
      Alert.alert('Error', 'The profile could not be loaded');
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async () => {
    if (!profile) return;
    
    setFollowLoading(true);
    const wasFollowing = profile.is_following;
    
    try {
      if (wasFollowing) {
        await unfollowUser(profileUserId, token);
        setProfile({
          ...profile,
          is_following: false,
          follower_count: String(parseInt(profile.follower_count) - 1)
        });
        Alert.alert('Success', 'You unfollowed the user');
      } else {
        await followUser(profileUserId, token);
        setProfile({
          ...profile,
          is_following: true,
          follower_count: String(parseInt(profile.follower_count) + 1)
        });
        Alert.alert('Success', 'You are now following this user');
      }
    } catch (error) {
      console.error('Error toggling follow:', error);
      Alert.alert('Error', 'Could not update');
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) {
    return (
      <ImageBackground
        source={require('../assets/profileBackground.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <BackButton />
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
        <BackButton />
        
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          
          <Text style={styles.profileName}>{profile?.username || 'User'}</Text>
          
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

          <TouchableOpacity 
            style={[
              styles.followButton,
              profile?.is_following && styles.followingButton,
              followLoading && styles.disabledButton
            ]} 
            onPress={handleFollowToggle}
            disabled={followLoading}
          >
            {followLoading ? (
              <ActivityIndicator size="small" color={profile?.is_following ? "#81A9EE" : "#FFF"} />
            ) : (
              <Text style={[
                styles.followButtonText,
                profile?.is_following && styles.followingButtonText
              ]}>
                {profile?.is_following ? 'Following' : 'Follow'}
              </Text>
            )}
          </TouchableOpacity>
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
    paddingTop: 20,
    marginTop: 150,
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
  followButton: {
    backgroundColor: '#81A9EE',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFF2D0',
    marginTop: 10,
  },
  followingButton: {
    backgroundColor: 'rgba(255, 242, 208, 0.9)',
  },
  followButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Manjari',
  },
  followingButtonText: {
    color: '#81A9EE',
  },
  disabledButton: {
    opacity: 0.6,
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