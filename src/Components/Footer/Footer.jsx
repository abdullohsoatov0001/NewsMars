import React from "react";

export default function Footer() {
    return (
        <footer className="bg-[#080B12] text-gray-300 py-10 mt-20 border-t border-[#1a1f29]">
            <div className="max-w-6xl mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between gap-10">

                    {/* Логотип + текст */}
                    <div className="max-w-sm">
                        <h2 className="text-2xl font-bold text-white mb-3">MarsNews</h2>
                        <p className="text-gray-400 text-[15px]">
                            Платформа, где собраны все новости, события и обновления учебного центра Mars Space.
                            Следите за жизнью центра быстро, удобно и в одном месте.
                        </p>
                    </div>

                    {/* Навигация */}
                    <div>
                        <h3 className="text-white font-semibold mb-3">Навигация</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-red-400 transition">Главная</a></li>
                            <li><a href="#" className="hover:text-red-400 transition">Новости</a></li>
                            <li><a href="#" className="hover:text-red-400 transition">О нас</a></li>
                            <li><a href="#" className="hover:text-red-400 transition">Контакты</a></li>
                        </ul>
                    </div>

                    {/* Соц. сети */}
                    <div>
                        <h3 className="text-white font-semibold mb-3">Мы в соц сетях</h3>
                        <div className="flex gap-4 text-[22px]">
                            <a href="#" className="hover:text-red-400 transition">📱</a>
                            <a href="#" className="hover:text-red-400 transition">💬</a>
                            <a href="#" className="hover:text-red-400 transition">▶️</a>
                        </div>
                    </div>
                </div>

                {/* Нижняя линия */}
                <div className="mt-10 pt-6 border-t border-[#1a1f29] text-center text-[14px] text-gray-500">
                    © {new Date().getFullYear()} MarsNews. Все права защищены.
                </div>
            </div>
        </footer>
    );
}
