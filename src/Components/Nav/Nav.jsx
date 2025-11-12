import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
    return (
        <div>
        <nav className="bg-[#0B0E16] py-5 ">
            <div className='max-w-[1150px] flex justify-between  items-center mx-auto bg-inherit'>
                <p className="text-[32px] font-bold text-white tracking-wide hover:text-[#FF2E63] transition duration-300 cursor-pointer">
                    MarsNews
                </p>

                <ul className="text-white text-[18px] flex gap-10">
                    <li>
                        <Link className="relative py-2 transition duration-300 hover:text-[#FF2E63] 
              after:content-[''] after:absolute after:left-0 after:-bottom-1 
              after:w-0 after:h-[2px] after:bg-[#ff2e2e] hover:after:w-full after:transition-all after:duration-300"  to="/">Главная</Link>
                    </li>
                    <li>
                        <Link className="relative py-2 transition duration-300 hover:text-[#FF2E63] 
              after:content-[''] after:absolute after:left-0 after:-bottom-1 
              after:w-0 after:h-[2px] after:bg-[#ff2e2e] hover:after:w-full after:transition-all after:duration-300" to="/news">Новости</Link>
                    </li>
                </ul>
            </div>
        </nav >
        <div className='h-0.5 bg-[#FF2E63]'></div>
        </div>
    )
}

export default Nav