import {
  StyleSheet,
  View,
  ImageBackground,
  ActivityIndicator,
  FlatList,
  StatusBar,
} from 'react-native';
import { useState, useEffect } from 'react';
import { getPosts } from '../api/api';
import backgroundImg from '../assets/allPosts.png';
import { Post } from '../components/post';

type PostResponse = {
  id: number;
  content: string;
  created_at: string;
  updated_at: string;
  user_id: number;
  username: string;
  likes: number[];
};

interface AllPostsProps {
  userId: number;
  token: string;
}

export default function AllPosts({ userId, token }: AllPostsProps) {
  const [isLoading, setLoading] = useState(true);
  const [posts, setPosts] = useState<PostResponse[]>([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      console.log('Loading posts...');
      const data = await getPosts(token);
      console.log('Posts loaded:', data.length);
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <ImageBackground
        source={backgroundImg}
        resizeMode="cover"
        style={styles.image}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#81A9EE" />
          </View>
        ) : (
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id.toString()}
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
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 140,
    paddingBottom: 140,
  },
});
