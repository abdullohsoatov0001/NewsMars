import React from 'react';

const Card = () => {
  return (
    <div className='p-[20px]'>
      <div className="max-w-full bg-gray-900 rounded-2xl shadow-lg">
        <img
          className="w-full h-[300px] object-cover"
          src="https://images.unsplash.com/photo-1603780470153-827fd1f32d32?auto=format&fit=crop&w=800&q=80"
          alt="Card image"
        />
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2 text-gray-800">Заголовок карточки</h2>
          <p className="text-gray-600 mb-4">
            Это краткое описание карточки. Оно может быть несколько строк и красиво смотреться.
          </p>
          <button className="px-4 py-2 bg-[#FF2E63] text-white rounded-lg hover:bg-[#ff506e] transition duration-300">
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
