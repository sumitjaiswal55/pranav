import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { quoteService } from '../services/quoteService';
import { PlusCircle, FileText, User as UserIcon } from 'lucide-react';

export default function AddQuote() {
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!text.trim()) {
      setError('Please enter a quote');
      return;
    }

    if (text.length < 10) {
      setError('Quote must be at least 10 characters long');
      return;
    }

    if (text.length > 500) {
      setError('Quote must be less than 500 characters');
      return;
    }

    setLoading(true);

    const { data, error: createError } = await quoteService.createQuote(
      text.trim(),
      author.trim() || 'Unknown'
    );

    if (createError) {
      setError(createError.message || 'Failed to create quote');
      setLoading(false);
    } else if (data) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Share Your Affirmation
          </h2>
          <p className="text-gray-600">
            Add a positive affirmation to inspire others
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-2">
                Affirmation Quote *
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  id="text"
                  name="text"
                  rows={6}
                  required
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="I am worthy of love and respect..."
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                {text.length} / 500 characters
              </p>
            </div>

            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                Author (optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="author"
                  name="author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Unknown"
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Leave blank if the author is unknown
              </p>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{loading ? 'Adding...' : 'Add Affirmation'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="mt-8 p-4 bg-blue-50 rounded-md">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Tips for great affirmations:</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Use present tense and positive language</li>
              <li>Make it personal and meaningful</li>
              <li>Keep it simple and easy to remember</li>
              <li>Focus on what you want, not what you want to avoid</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
