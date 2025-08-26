import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
    MapPin, 
    Phone, 
    Mail, 
    Clock,
    Facebook,
    Instagram,
    Youtube,
    Twitter
} from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer>
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
                    {/* Logo and Social Media - Selalu ditampilkan */}
                    <div className="md:col-span-1 flex flex-col items-center md:items-start">
                        <div className="mb-4 w-40 md:w-48 mx-auto md:mx-0">
                            <Image
                                src="/logo/logo.png"
                                alt="TICS Cinema Logo"
                                width={200}
                                height={80}
                                layout="responsive"
                                className="object-contain"
                            />
                        </div>
                        <p className="text-gray-400 text-sm font-semibold text-center md:text-left mb-4 md:mb-6">
                            Best Hangout Way for Movie Lovers
                        </p>
                        
                        {/* Social Media */}
                        <div className="flex justify-center md:justify-start space-x-3 md:space-x-4">
                            <Link 
                                href="https://instagram.com" 
                                target="_blank"
                                className="bg-gray-700 hover:bg-pink-600 p-2 rounded-lg transition-colors duration-300"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </Link>
                            <Link 
                                href="https://facebook.com" 
                                target="_blank"
                                className="bg-gray-700 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-300"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </Link>
                            <Link 
                                href="https://youtube.com" 
                                target="_blank"
                                className="bg-gray-700 hover:bg-red-600 p-2 rounded-lg transition-colors duration-300"
                                aria-label="YouTube"
                            >
                                <Youtube size={18} />
                            </Link>
                            <Link 
                                href="https://twitter.com" 
                                target="_blank"
                                className="bg-gray-700 hover:bg-blue-400 p-2 rounded-lg transition-colors duration-300"
                                aria-label="Twitter"
                            >
                                <Twitter size={18} />
                            </Link>
                        </div>
                    </div>
                    
                    {/* Quick Links - Disembunyikan di mobile/tablet */}
                    <div className="hidden md:block">
                        <ul className="space-y-3">
                            <li>
                                <Link href="/movies" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    Now Showing
                                </Link>
                            </li>
                            <li>
                                <Link href="/upcoming" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    Coming Soon
                                </Link>
                            </li>
                            <li>
                                <Link href="/theaters" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    Our Theaters
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* About Us - Disembunyikan di mobile/tablet */}
                    <div className="hidden md:block">
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    Our Story
                                </Link>
                            </li>
                            <li>
                                <Link href="/news" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    News & Updates
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-stone-300 hover:text-white transition-colors duration-300 text-base">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                     {/* Contact Us - Selalu ditampilkan */}
                    <div className="text-center md:text-left">
                        <div className="space-y-4">
                            <div className="flex flex-col md:flex-row md:items-start items-center">
                                <div className="mb-2 md:mb-0 md:mr-3 flex justify-center md:justify-start">
                                    <MapPin className="text-red-500 mt-1 flex-shrink-0" size={16} />
                                </div>
                                <div className="text-center md:text-left">
                                    <p className="text-gray-300 text-sm">
                                        Jl. Somewhere No.123<br />
                                        Padang Kota, 00000<br />
                                        Indonesia
                                    </p>
                                </div>
                            </div>
                        
                            <div className="flex flex-col md:flex-row md:items-center items-center">
                                <div className="mb-2 md:mb-0 md:mr-3 flex justify-center md:justify-start">
                                    <Phone className="text-red-500 flex-shrink-0" size={16} />
                                </div>
                                <p className="text-gray-300 text-sm">+62 751 1234 56</p>
                            </div>
                            
                            <div className="flex flex-col md:flex-row md:items-center items-center">
                                <div className="mb-2 md:mb-0 md:mr-3 flex justify-center md:justify-start">
                                    <Mail className="text-red-500 flex-shrink-0" size={16} />
                                </div>
                                <p className="text-gray-300 text-sm">info@ticscinema.com</p>
                            </div>
                            
                            <div className="flex flex-col md:flex-row md:items-start items-center">
                                <div className="mb-2 md:mb-0 md:mr-3 flex justify-center md:justify-start">
                                    <Clock className="text-red-500 mt-1 flex-shrink-0" size={16} />
                                </div>
                                <div className="text-center md:text-left">
                                    <p className="text-gray-300 text-sm">
                                        Mon - Sun: 10:00 AM - 11:00 PM<br />
                                        Customer Service: 24/7
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 bg-gray-900 py-4">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            ©{currentYear} TICS Cinema by AmanahSuci. All rights reserved.
                        </p>
                        <div className="flex space-x-4 md:space-x-6">
                            <button className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                                Privacy Policy
                            </button>
                            <button className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                                Terms of Service
                            </button>
                            <button className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                                Sitemap
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
