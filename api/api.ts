import axios from 'axios';

const API_URL = 'https://tec-social-network.onrender.com/api';

export interface LoginResponse {
  token: string;
  userId: number;
  username: string;
}

export interface SignupResponse {
  token: string;
}

export interface UserProfile {
  id: number;
  username: string;
  follower_count: string;
  following_count: string;
  is_following: boolean;
}

export interface Post {
  id: number;
  content: string;
  created_at: string;
  updated_at: string;
  user_id: number;
  username: string;
  likes: number[];
}

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(`${API_URL}/auth/login`, {
      email,
      password,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error en login: ", error);
    throw error;
  }
};

export const signup = async (username: string, email: string, password: string): Promise<SignupResponse> => {
  try {
    const response = await axios.post<SignupResponse>(`${API_URL}/auth/signup`, {
      username,
      email,
      password,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error en signup: ", error);
    throw error;
  }
};

export const getPosts = async (token: string): Promise<Post[]> => {
  try {
    const response = await axios.get(`${API_URL}/posts?page=1&limit=50`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error getting posts: ", error);
    throw error;
  }
};

export const getFollowedPosts = async (token: string): Promise<Post[]> => {
  try {
    const response = await axios.get(`${API_URL}/feed?page=1&limit=50`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error getting feed: ", error);
    throw error;
  }
};

export const createPost = async (content: string, token: string) => {
  try {
    const response = await axios.post(`${API_URL}/posts`, 
      { content }, 
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error creating post: ", error);
    throw error;
  }
};

export const updatePost = async (postId: number, content: string, token: string) => {
  try {
    const response = await axios.patch(`${API_URL}/posts/${postId}`, 
      { content }, 
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error updating post: ", error);
    throw error;
  }
};

export const deletePost = async (postId: number, token: string) => {
  try {
    const response = await axios.delete(`${API_URL}/posts/${postId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting post: ", error);
    throw error;
  }
};

export const likePost = async (postId: number, token: string) => {
  try {
    const response = await axios.put(`${API_URL}/posts/${postId}/like`, {}, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error liking post: ", error);
    throw error;
  }
};

export const unlikePost = async (postId: number, token: string) => {
  try {
    const response = await axios.delete(`${API_URL}/posts/${postId}/like`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error unliking post: ", error);
    throw error;
  }
};

export const getUserProfile = async (userId: number, token: string): Promise<UserProfile> => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error getting user profile: ", error);
    throw error;
  }
};

export const getUserPosts = async (userId: number, token: string): Promise<Post[]> => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}/posts?page=1&limit=50`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error getting user posts: ", error);
    throw error;
  }
};

export const followUser = async (userId: number, token: string) => {
  try {
    const response = await axios.put(`${API_URL}/users/${userId}/follow`, {}, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error following user: ", error);
    throw error;
  }
};

export const unfollowUser = async (userId: number, token: string) => {
  try {
    const response = await axios.delete(`${API_URL}/users/${userId}/follow`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error unfollowing user: ", error);
    throw error;
  }
};