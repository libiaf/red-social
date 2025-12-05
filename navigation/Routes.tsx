import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import ProfileScreen from '../screens/profileScreen';
import UserProfile from '../screens/UserProfile';
import SharePost from '../screens/SharePost';
import AllPosts from '../screens/allPosts';
import Feed from '../screens/feed';

const Stack = createNativeStackNavigator();

interface RoutesProps {
  isAuthenticated: boolean;
  token: string | null;
  userId: number | null;
  onLogin: (token: string, userId: number) => void;
  onLogout: () => void;
}

export default function Routes({ isAuthenticated, token, userId, onLogin, onLogout }: RoutesProps) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Login">
            {(props) => <Login {...props} onLogin={onLogin} />}
          </Stack.Screen>
          <Stack.Screen name="Signup">
            {(props) => <Signup {...props} onLogin={onLogin} />}
          </Stack.Screen>
        </>
      ) : (
        <>
          <Stack.Screen name="AllPosts">
            {(props) => <AllPosts {...props} token={token!} userId={userId!} />}
          </Stack.Screen>
          <Stack.Screen name="Feed">
            {(props) => <Feed {...props} token={token!} userId={userId!} />}
          </Stack.Screen>
          <Stack.Screen name="Profile">
            {(props) => <ProfileScreen {...props} token={token!} userId={userId!} onLogout={onLogout} />}
          </Stack.Screen>
          <Stack.Screen name="UserProfile">
            {(props) => <UserProfile {...props} token={token!} userId={userId!} />}
          </Stack.Screen>
          <Stack.Screen name="SharePost">
            {(props) => <SharePost {...props} token={token!} />}
          </Stack.Screen>
        </>
      )}
    </Stack.Navigator>
  );
}