import React from 'react'

const Contacts = () => {
    return (
        <section>
            <div className='h-[1px] bg-white w-full mt-[80px] '></div>
            <div className='max-w-[1150px] mx-auto'>
                <h4 className='text-[40px] font-bold text-white text-center mt-[30px]'>Контакты</h4>

                <p className="text-gray-300 mb-10 max-w-2xl mt-[30px]">
                    Если у вас есть вопросы, предложения или вы хотите связаться с нами — используйте удобный
                    способ связи ниже. Мы открыты для обратной связи!
                </p>

                <div className="grid md:grid-cols-3 gap-8">

                    <div className="bg-[#151A24] p-6 rounded-xl text-white border border-[#222630] hover:border-red-500 transition">
                        <h3 className="text-xl font-semibold mb-3">📍 Адрес</h3>
                        <p className="text-gray-300">г. Ташкент, Chilonzor — Mars Space</p>
                    </div>

                    <div className="bg-[#151A24] p-6 rounded-xl border text-white border-[#222630] hover:border-red-500 transition">
                        <h3 className="text-xl font-semibold mb-3">📞 Телефон</h3>
                        <p className="text-gray-300">+998 90 000 00 00</p>
                    </div>

                    <div className="bg-[#151A24] p-6 rounded-xl border text-white border-[#222630] hover:border-red-500 transition">
                        <h3 className="text-xl font-semibold mb-3">✉️ Email</h3>
                        <p className="text-gray-300">marsnews@info.uz</p>
                    </div>
                </div>

                <div className="mt-10">
                    <h3 className="text-xl font-semibold mb-4 text-white">🌐 Соц сети</h3>
                    <div className="flex gap-5 text-[28px]">
                        <a href="#" className="hover:text-red-500 transition">📱</a>
                        <a href="#" className="hover:text-red-500 transition">💬</a>
                        <a href="#" className="hover:text-red-500 transition">▶️</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contacts