import React from 'react';

export default function SignIn({ onLogin }) {
  
  const handleLoginClick = (e) => {
    e.preventDefault();
    onLogin(); // This tells App.jsx to change the screen to the generator!
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full text-center">
        <h2 className="text-2xl font-bold text-blue-900 mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-6">Sign in to your Social Content Generator.</p>
        
        <button 
          onClick={handleLoginClick}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-md"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}