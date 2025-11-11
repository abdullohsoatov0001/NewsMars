import React from 'react'

const Section = () => {
  return (
    <section>
      <div className='h-[1px] bg-white w-full mt-[80px] '></div>
      <div className='max-w-[1150px] mx-auto'>
        <h2 className='text-white  text-[56px] font-bold text-center pt-[40px]'>Наши новости </h2>
        <div className='flex justify-between gap-[30px] mt-[50px] items-center'>
          <div>
            <p className='text-[22px] text-white mt-[20px] '
            ><span className='font-bold text-blue-500'>Приветствуем вас на планете главных событий в мире науки, технологий и образования!</span> Здесь мы делимся самыми свежими достижениями, анонсами и победами нашего учебного центра, а также заглядываем за горизонт будущих открытий и карьерных возможностей!"</p>
            <p className='text-[22px] text-white mt-[20px] mt-[20x] font-bold'>Не пропустите важные анонсы, фотоотчеты с мероприятий и советы от наших экспертов!</p>
          </div>
          <img width={'400px'} className='rounded-[20px]' height={'500px'} src="https://play-lh.googleusercontent.com/pc7f5Y7RZ_7uEtHMUSZgYhhSGeEl9lKImEsu1FVn_T7scLVW8eUQoV2FQZAOWn4VCBjC" alt="" />
        </div>
      </div>
    </section>
  )
}

export default Section