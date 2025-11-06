import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { quoteService } from '../services/quoteService';
import QuoteCard from '../components/QuoteCard';
import { User as UserIcon, Heart, FileText } from 'lucide-react';

export default function Profile() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('quotes');
  const [userQuotes, setUserQuotes] = useState([]);
  const [favoriteQuotes, setFavoriteQuotes] = useState([]);
  const [userLikes, setUserLikes] = useState([]);
  const [userFavorites, setUserFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([
      fetchUserQuotes(),
      fetchFavoriteQuotes(),
      fetchUserLikes(),
      fetchUserFavorites(),
    ]);
    setLoading(false);
  };

  const fetchUserQuotes = async () => {
    if (user) {
      const { data, error } = await quoteService.getUserQuotes(user.id);
      if (!error && data) {
        setUserQuotes(data);
      }
    }
  };

  const fetchFavoriteQuotes = async () => {
    if (user) {
      const { data, error } = await quoteService.getUserFavorites(user.id);
      if (!error && data) {
        setFavoriteQuotes(data);
      }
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

  const handleQuoteUpdate = () => {
    loadData();
  };

  const handleQuoteDelete = (quoteId) => {
    setUserQuotes(userQuotes.filter(q => q.id !== quoteId));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-full p-6">
              <UserIcon className="w-16 h-16 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {profile?.username || 'User'}
              </h1>
              {profile?.full_name && (
                <p className="text-lg text-gray-600 mt-1">{profile.full_name}</p>
              )}
              <p className="text-sm text-gray-500 mt-2">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <FileText className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{userQuotes.length}</p>
                  <p className="text-sm text-gray-600">Quotes Shared</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Heart className="w-8 h-8 text-red-600" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{userLikes.length}</p>
                  <p className="text-sm text-gray-600">Quotes Liked</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Heart className="w-8 h-8 text-yellow-600 fill-current" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{favoriteQuotes.length}</p>
                  <p className="text-sm text-gray-600">Favorites</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('quotes')}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'quotes'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Quotes ({userQuotes.length})
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'favorites'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Favorites ({favoriteQuotes.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'quotes' && (
              <div>
                {userQuotes.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">You haven't shared any quotes yet</p>
                    <a
                      href="/add-quote"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Share Your First Quote
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userQuotes.map((quote) => (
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
            )}

            {activeTab === 'favorites' && (
              <div>
                {favoriteQuotes.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">You haven't favorited any quotes yet</p>
                    <a
                      href="/dashboard"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Explore Quotes
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favoriteQuotes.map((quote) => (
                      <QuoteCard
                        key={quote.id}
                        quote={quote}
                        userLikes={userLikes}
                        userFavorites={userFavorites}
                        onUpdate={handleQuoteUpdate}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
