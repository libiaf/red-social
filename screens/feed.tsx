import { StyleSheet, View, ImageBackground, ActivityIndicator, FlatList, StatusBar, Text } from 'react-native';
import { useState, useEffect } from 'react';
import { getFollowedPosts } from '../api/api';
import backgroundImg from '../assets/followersPosts.png';
import { Post } from '../components/post';

type PostResponse = {
  id: number;
  content: string;
  created_at: string;
  updated_at: string;
  user_id: number;
  username: string;
  likes: number[];
}

interface FeedProps {
  userId: number;
  token: string;
}

export default function Feed({ userId, token }: FeedProps) {
  const [isLoading, setLoading] = useState(true);
  const [posts, setPosts] = useState<PostResponse[]>([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      console.log('Loading feed...');
      const data = await getFollowedPosts(token);
      setPosts(data);
    } catch (error) {
      console.error('Error loading feed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <ImageBackground source={backgroundImg} resizeMode='cover' style={styles.image}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ffffff" />
          </View>
        ) : posts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Follow other accounts to see their posts!
            </Text>
          </View>
        ) : (
          <FlatList
            data={posts}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Post
                username={item.username}
                content={item.content}
                likes={item.likes}
                userId={item.user_id}
                id={item.id}
                currUserId={userId}
                token={token}
                onPostDeleted={loadPosts}
                onPostUpdated={loadPosts}
              />
            )}
          />
        )}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    color: '#3A4682',
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'Manjari',
    lineHeight: 26,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 140,
    paddingBottom: 140,
  },
});