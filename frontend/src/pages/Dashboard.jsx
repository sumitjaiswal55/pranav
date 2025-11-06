import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { quoteService } from '../services/quoteService';
import QuoteCard from '../components/QuoteCard';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [dailyQuote, setDailyQuote] = useState(null);
  const [userLikes, setUserLikes] = useState([]);
  const [userFavorites, setUserFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([
      fetchQuotes(),
      fetchDailyQuote(),
      fetchUserLikes(),
      fetchUserFavorites(),
    ]);
    setLoading(false);
  };

  const fetchQuotes = async () => {
    const { data, error } = await quoteService.getAllQuotes();
    if (!error && data) {
      setQuotes(data);
    }
  };

  const fetchDailyQuote = async () => {
    const { data, error } = await quoteService.getRandomQuote();
    if (!error && data) {
      setDailyQuote(data);
    }
  };

  const fetchUserLikes = async () => {
    if (user) {
      const { data, error } = await quoteService.getUserLikes(user.id);
      if (!error && data) {
        setUserLikes(data);
      }
    }
  };

  const fetchUserFavorites = async () => {
    if (user) {
      const { data, error } = await quoteService.getUserFavorites(user.id);
      if (!error && data) {
        setUserFavorites(data.map(q => q.id));
      }
    }
  };

  const handleRefreshDaily = async () => {
    setRefreshing(true);
    await fetchDailyQuote();
    setRefreshing(false);
  };

  const handleQuoteUpdate = () => {
    loadData();
  };

  const handleQuoteDelete = (quoteId) => {
    setQuotes(quotes.filter(q => q.id !== quoteId));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your affirmations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold flex items-center space-x-2">
                  <Sparkles className="w-6 h-6" />
                  <span>Your Daily Affirmation</span>
                </h2>
                <button
                  onClick={handleRefreshDaily}
                  disabled={refreshing}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  title="Get a new quote"
                >
                  <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {dailyQuote ? (
                <div className="space-y-4">
                  <blockquote className="text-xl italic">
                    "{dailyQuote.text}"
                  </blockquote>
                  <footer className="text-lg opacity-90">
                    — {dailyQuote.author || 'Unknown'}
                  </footer>
                </div>
              ) : (
                <p className="text-lg italic">No quote available yet. Add some quotes to get started!</p>
              )}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">All Affirmations</h3>
          <p className="text-gray-600">Discover and share positive affirmations with the community</p>
        </div>

        {quotes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No quotes yet. Be the first to add one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quotes.map((quote) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                userLikes={userLikes}
                userFavorites={userFavorites}
                onUpdate={handleQuoteUpdate}
                onDelete={handleQuoteDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
