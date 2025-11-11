import React from "react";

export default function AboutMarsNews() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-black/0 to-black/30 text-white">
      <div className='h-[1px] bg-white w-full mt-[80px] '></div>

      <div className="max-w-[1150px] mx-auto px-6 mt-[30px]">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">О нас</h2>

        <p className="text-gray-300 mb-8">
          MarsNews — это информационная платформа, созданная для тех, кто хочет быть в курсе всего,
          что происходит в учебном центре <span className="font-semibold text-red-400">Mars Space</span>.
          Здесь собраны актуальные новости, события, обновления, достижения студентов и преподавателей,
          а также важные объявления, связанные с учебным процессом.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">📰 Что можно найти на этом сайте?</h3>
            <ul className="list-none space-y-3 text-gray-200">
              <li>• Свежие новости и события учебного центра</li>
              <li>• Информацию о новых курсах, проектах и мероприятиях</li>
              <li>• Истории успеха студентов</li>
              <li>• Объявления и важные обновления для учащихся</li>
              <li>• Фото- и видео-репортажи с мероприятий</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">🎯 Для кого создан MarsNews?</h3>
            <p className="text-gray-200 mb-4">
              Для всех, кто хочет следить за жизнью Mars Space: студентов, родителей, преподавателей,
              выпускников и тех, кто просто интересуется деятельностью центра.
            </p>
            <p className="text-gray-300">
              MarsNews помогает оставаться в курсе всего самого важного — просто, быстро и удобно.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
