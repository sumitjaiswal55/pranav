import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col items-center justify-center space-y-2">
          <p className="text-sm flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>by Affirmify Team</span>
          </p>
          <p className="text-xs text-gray-400">
            Spread positivity, one affirmation at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}
