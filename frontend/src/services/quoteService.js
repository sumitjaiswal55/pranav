import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

export const quoteService = {
  async getAllQuotes() {
    try {
      const response = await apiClient.get('/quotes');
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async getQuoteById(id) {
    try {
      const response = await apiClient.get(`/quotes/${id}`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async getRandomQuote() {
    try {
      const response = await apiClient.get('/quotes/random');
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async createQuote(text, author = 'Unknown') {
    try {
      const response = await apiClient.post('/quotes', { text, author });
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async updateQuote(id, text, author) {
    try {
      const response = await apiClient.put(`/quotes/${id}`, { text, author });
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async deleteQuote(id) {
    try {
      await apiClient.delete(`/quotes/${id}`);
      return { error: null };
    } catch (error) {
      return { error };
    }
  },

  async likeQuote(quoteId) {
    try {
      const response = await apiClient.post(`/quotes/${quoteId}/like`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async unlikeQuote(quoteId) {
    try {
      await apiClient.delete(`/quotes/${quoteId}/like`);
      return { error: null };
    } catch (error) {
      return { error };
    }
  },

  async getUserLikes(userId) {
    try {
      const response = await apiClient.get(`/users/${userId}/likes`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: [], error };
    }
  },

  async favoriteQuote(quoteId) {
    try {
      const response = await apiClient.post(`/quotes/${quoteId}/favorite`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async unfavoriteQuote(quoteId) {
    try {
      await apiClient.delete(`/quotes/${quoteId}/favorite`);
      return { error: null };
    } catch (error) {
      return { error };
    }
  },

  async getUserFavorites(userId) {
    try {
      const response = await apiClient.get(`/users/${userId}/favorites`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: [], error };
    }
  },

  async getUserQuotes(userId) {
    try {
      const response = await apiClient.get(`/users/${userId}/quotes`);
      return { data: response.data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },
};