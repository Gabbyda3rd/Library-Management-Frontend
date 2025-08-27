import React from 'react';
import { Edit, Trash2, BookOpen } from 'lucide-react';

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {book.title}
          </h3>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(book)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <p><span className="font-medium">Author:</span> {book.author}</p>
        <p><span className="font-medium">ISBN:</span> {book.isbn}</p>
        <p><span className="font-medium">Genre:</span> {book.genre}</p>
        <p><span className="font-medium">Year:</span> {book.published_year}</p>
        <p><span className="font-medium">Price:</span> ${book.price}</p>
      </div>
      
      {book.description && (
        <p className="mt-3 text-sm text-gray-700 line-clamp-2">
          {book.description}
        </p>
      )}
      
      <div className="mt-4 flex justify-between items-center">
        <div className="flex space-x-4 text-sm">
          <span className="text-gray-600">
            Total: <span className="font-medium">{book.total_copies}</span>
          </span>
          <span className="text-green-600">
            Available: <span className="font-medium">{book.available_copies}</span>
          </span>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full ${
          book.available_copies > 0 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {book.available_copies > 0 ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
    </div>
  );
};

export default BookCard;