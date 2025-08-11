import { Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-brand"><Facebook /></a>
          <a href="#" className="hover:text-brand"><Twitter /></a>
        </div>
        <p>© 2025 My Awesome Library</p>
      </div>
    </footer>
  );
};