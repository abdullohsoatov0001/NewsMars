import React from 'react'
import Nav from '../Nav/Nav'
import imgHeader from './../../assets/png.png';


const Header = () => {
    return (
        <header className="">
            <Nav />
            <div className="max-w-[1150px] mx-auto mt-[100px]">
                <div className="max-w-[1150px] mx-auto flex items-center justify-between gap-10">

                    <div className="max-w-[550px]">
                        <h1 className="text-[48px] leading-tight text-blue-200 font-bold mb-4">
                            Новости <span className="text-[#FF2E63]">Mars Space</span>
                        </h1>
                        <p className="text-[18px] text-gray-300 mb-6">
                            Будь в курсе последних событий, достижений и проектов Mars Space —
                            учебного центра будущего, где студенты создают инновации, покоряют IT и строят свою карьеру.
                        </p>

                        <button className="px-8 py-3 bg-[#FF2E63] text-white text-[18px] rounded-lg hover:bg-[#ff4877] transition">
                            Читать новости
                        </button>
                    </div>
                    <div className='relative'>
                        <img className='w-[500px] h-[380px] rounded-[15px]' src={imgHeader} alt="" />
                        <div className='absolute border-[1px] border-white top-10 left-5 rounded-[5px] w-[500px] h-[380px]'>
                        
                        </div>
                    </div>
                </div>
            </div>
        </header>

    )
}

export default Header