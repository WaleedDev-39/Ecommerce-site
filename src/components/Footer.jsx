import React from 'react'
import logo from '../assets/images/logo.png'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'


function Footer() {
    return (
        <footer className='bg-slate-900 shadow-md'>
            <div className='container mx-auto px-4'>
                <div className='min-h-16'>
                    <div className='text-white flex justify-between items-center flex-col md:flex-row py-10'>
                        <h2 className='text-4xl font-bold '>
                            Subscribe Our Newsletter
                        </h2>

                        <form className='md:w-1/3 w-full mt-8 md:mt-0 relative bg-white text-black '>
                            <input type="text" placeholder='Enter your Email' className='p-4 rounded shadow-md w-full focus:outline-none' />
                            <button className='bg-blue-400 py-3 px-4 rounded-full absolute right-3 top-1 cursor-pointer '>
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className='bg-slate-800 py-8 text-white'>
                <div className='mx-auto container px-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
                        <div>
                            <img src={logo} className='my-4 w-[150px]' />
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Et exercitationem amet voluptatum quia in.
                            </p>
                            <div className='flex items-center gap-8 mt-6'>
                                <Facebook
                                    size={35}
                                    className='bg-white text-black rounded-md p-2 cursor-pointer'
                                />
                                <Twitter
                                    size={35}
                                    className='bg-white text-black rounded-md p-2 cursor-pointer'
                                />
                                <Youtube
                                    size={35}
                                    className='bg-white text-black rounded-md p-2 cursor-pointer'
                                />
                                <Instagram
                                    size={35}
                                    className='bg-white text-black rounded-md p-2 cursor-pointer'
                                />
                            </div>
                        </div>

                        <div>
                            <h2 className='text-2xl font-semibold my-4'>Pages</h2>
                            <ul>
                                <li><Link to="/">Home </Link></li>
                                <li><Link to="/">About</Link></li>
                                <li><Link to="/">FAQs </Link></li>
                                <li><Link to="/">Contact </Link></li>
                            </ul>
                        </div>

                        <div>
                            <h2 className='text-2xl font-semibold my-4'>Categories</h2>
                            <ul>
                                <li><Link to="/">Monitors</Link></li>
                                <li><Link to="/">GPUs </Link></li>
                                <li><Link to="/">Laptops </Link></li>
                                <li><Link to="/">Power Supplies </Link></li>
                            </ul>
                        </div>

                        <div>
                            <h2 className='text-2xl font-semibold my-4'>About</h2>
                            <p>70 Washington Square South, New York, NY 10012, United States </p>
                            <p>+12345 678 910</p>
                            <p>+12345 678 387</p>
                        </div>

                    </div>

                </div>

            </div>

            <div className='text-white mx-auto container py-2 text-center'>
                <p>Copyright &copy; 2025 OnlineShopingStore</p>
            </div>
        </footer>
    )
}

export default Footer