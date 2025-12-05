import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { signup, login } from '../api/api';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<any>;

interface SignupProps {
  onLogin: (token: string, userId: number) => void;
}

const Signup = ({ onLogin }: SignupProps) => {
  const navigation = useNavigation<NavigationProp>();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (
      username.trim().length === 0 ||
      email.trim().length === 0 ||
      password.trim().length === 0
    ) {
      Alert.alert('Error', 'Please complete all fields');
      return;
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasMinLength = password.length >= 8;

    if (!hasUpperCase || !hasNumber || !hasSpecialChar || !hasMinLength) {
      Alert.alert(
        'Invalid password',
        'The password must contain:\n• Minimum 8 characters\n• One uppercase letter\n• One number\n• One special character'
      );
      return;
    }

    setLoading(true);
    try {
      await signup(username, email, password);
      Alert.alert('Success!', 'Account created successfully. Please log in.', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]);
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'The account could not be created.';
      Alert.alert('Error', errorMsg);
      console.error('Error signup:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginNavigation = () => {
    navigation.navigate('Login');
  };

  return (
    <ImageBackground
      source={require('../assets/LOG-IN.png')}
      style={styles.background}
      resizeMode="cover">
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Create an account</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder=""
              autoCapitalize="none"
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder=""
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                value={password}
                onChangeText={setPassword}
                placeholder=""
                secureTextEntry={!showPassword}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={24}
                  color="#81A9EE"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSignup}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#81A9EE" />
            ) : (
              <Text style={styles.buttonText}>Sign up</Text>
            )}
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Already have an account?</Text>
            <TouchableOpacity onPress={handleLoginNavigation}>
              <Text style={styles.signupLink}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 450,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 30,
    paddingTop: 40,
    padding: 40,
    width: '100%',
    height: 700,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    fontFamily: 'Manjari',
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
    marginBottom: 25,
    color: '#000000',
    fontFamily: 'ManjariBold',
  },
  inputContainer: {
    marginBottom: 15,
    fontFamily: 'Manjari',
    width: '100%',
    alignItems: 'flex-start',
    paddingLeft: 20,
  },
  label: {
    fontSize: 20,
    marginBottom: 8,
    color: '#81A9EE',
    fontWeight: '400',
    fontFamily: 'Manjari',
    alignSelf: 'flex-start',
  },
  input: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    fontFamily: 'Manjari',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#81A9EE',
    backgroundColor: 'rgba(170, 180, 231, 0.10)',
    shadowColor: '#81A9EE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    width: 238,
  },
  button: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#81A9EE',
    backgroundColor: '#FFF2D0',
    shadowColor: 'rgba(14, 9, 20, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
    width: 160,
    height: 59,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 5,
    marginTop: 25,
    fontFamily: 'Manjari',
    color: '#81A9EE',
    alignSelf: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#81A9EE',
    fontSize: 29,
    textAlign: 'center',
    fontFamily: 'Manjari',
  },
  signupContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginTop: 20,
    gap: 5,
    fontFamily: 'Manjari',
    alignItems: 'center',
  },
  signupText: {
    color: '#81A9EE',
    fontSize: 12,
    fontFamily: 'Manjari',
  },
  signupLink: {
    color: '#81A9EE',
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
    fontFamily: 'Manjari',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#81A9EE',
    borderRadius: 20,
    backgroundColor: 'rgba(170, 180, 231, 0.10)',
    shadowColor: '#81A9EE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    width: 238,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    fontFamily: 'Manjari',
  },
  eyeButton: {
    paddingHorizontal: 15,
  },
});

export default Signup;
