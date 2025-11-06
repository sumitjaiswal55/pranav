import { useState } from 'react';
import { Heart, Star, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { quoteService } from '../services/quoteService';

export default function QuoteCard({ quote, userLikes, userFavorites, onUpdate, showActions = true, onDelete }) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(userLikes?.includes(quote.id) || false);
  const [isFavorited, setIsFavorited] = useState(userFavorites?.includes(quote.id) || false);
  const [likesCount, setLikesCount] = useState(quote.likes_count || 0);
  const [isLoading, setIsLoading] = useState(false);

  const handleLike = async (e) => {
    e.stopPropagation();
    if (!user || isLoading) return;

    setIsLoading(true);
    if (isLiked) {
      const { error } = await quoteService.unlikeQuote(quote.id);
      if (!error) {
        setIsLiked(false);
        setLikesCount(prev => prev - 1);
        if (onUpdate) onUpdate();
      }
    } else {
      const { error } = await quoteService.likeQuote(quote.id);
      if (!error) {
        setIsLiked(true);
        setLikesCount(prev => prev + 1);
        if (onUpdate) onUpdate();
      }
    }
    setIsLoading(false);
  };

  const handleFavorite = async (e) => {
    e.stopPropagation();
    if (!user || isLoading) return;

    setIsLoading(true);
    if (isFavorited) {
      const { error } = await quoteService.unfavoriteQuote(quote.id);
      if (!error) {
        setIsFavorited(false);
        if (onUpdate) onUpdate();
      }
    } else {
      const { error } = await quoteService.favoriteQuote(quote.id);
      if (!error) {
        setIsFavorited(true);
        if (onUpdate) onUpdate();
      }
    }
    setIsLoading(false);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!user || isLoading) return;

    if (window.confirm('Are you sure you want to delete this quote?')) {
      setIsLoading(true);
      const { error } = await quoteService.deleteQuote(quote.id);
      if (!error && onDelete) {
        onDelete(quote.id);
      }
      setIsLoading(false);
    }
  };

  const canDelete = user && quote.created_by === user.id;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col h-full">
        <blockquote className="flex-grow">
          <p className="text-lg text-gray-800 italic mb-4">"{quote.text}"</p>
          <footer className="text-sm text-gray-600">
            — {quote.author || 'Unknown'}
          </footer>
        </blockquote>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>By {quote.profiles?.username || 'Unknown'}</span>
            </div>

            {showActions && (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleLike}
                  disabled={isLoading}
                  className={`flex items-center space-x-1 transition-colors ${
                    isLiked
                      ? 'text-red-500 hover:text-red-600'
                      : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`}
                  />
                  <span className="text-sm">{likesCount}</span>
                </button>

                <button
                  onClick={handleFavorite}
                  disabled={isLoading}
                  className={`transition-colors ${
                    isFavorited
                      ? 'text-yellow-500 hover:text-yellow-600'
                      : 'text-gray-400 hover:text-yellow-500'
                  }`}
                >
                  <Star
                    className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`}
                  />
                </button>

                {canDelete && (
                  <button
                    onClick={handleDelete}
                    disabled={isLoading}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
