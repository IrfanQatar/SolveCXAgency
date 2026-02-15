
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NavItem } from '../types';
import { SolveCXLogoIcon, MenuIcon, CloseIcon, ChevronDownIcon } from './icons';

const navItems: NavItem[] = [
  {
    name: 'Services',
    href: '#',
    dropdown: [
      { name: 'Cisco UCCE/UCCX', href: '/services#cisco-ucce' },
      { name: 'Cisco Webex Contact Center', href: '/services#cisco-webex' },
      { name: 'Amazon Connect', href: '/services#amazon-connect' },
      { name: 'Genesys Cloud', href: '/services#genesys-cloud' },
      { name: 'Cloud Migration', href: '/services#cloud-migration' },
    ],
  },
  {
    name: 'AI Products',
    href: '#',
    dropdown: [
      { name: 'AI Voice Agents', href: '/ai-products#voice-agents' },
      { name: 'WhatsApp Chatbots', href: '/ai-products#whatsapp' },
      { name: 'Social Media Chatbots', href: '/ai-products#social' },
    ],
  },
  { name: 'Industries', href: '/industries' },
  {
    name: 'Resources',
    href: '#',
    dropdown: [
      { name: 'Case Studies', href: '/resources#case-studies' },
      { name: 'Blog', href: '/resources#blog' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const Dropdown: React.FC<{ items: NavItem[]; parentName: string }> = ({ items, parentName }) => (
  <div className="absolute top-full left-1/2 -translate-x-1/2 min-w-[200px] bg-gray-800 rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 transform invisible group-hover:translate-y-2 group-focus-within:translate-y-2 translate-y-4 z-50">
    <div className="p-2">
      {items.map((item) => (
        <Link
          key={item.name}
          to={item.href}
          className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
        >
          {item.name}
        </Link>
      ))}
    </div>
  </div>
);

const MobileDropdown: React.FC<{ item: NavItem; closeMenu: () => void }> = ({ item, closeMenu }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen(!isOpen);
    };

    return (
        <div className="py-2">
            <div
                onClick={handleToggle}
                className="flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 cursor-pointer"
            >
                <span>{item.name}</span>
                <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
            {isOpen && (
                <div className="pl-4 mt-2 space-y-1">
                    {item.dropdown?.map((subItem) => (
                        <NavLink
                            key={subItem.name}
                            to={subItem.href}
                            onClick={closeMenu}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-gray-700"
                        >
                            {subItem.name}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
};


const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <SolveCXLogoIcon className="h-8 w-8 text-cyan-400" />
              <span className="text-2xl font-bold tracking-tight">SolveCX</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <nav className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <div key={item.name} className="group relative">
                  {item.dropdown ? (
                    <a
                      href={item.href}
                      className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center"
                    >
                      <span>{item.name}</span>
                      <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </a>
                  ) : (
                    <NavLink
                      to={item.href}
                      className={({ isActive }) => 
                        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  )}
                  {item.dropdown && <Dropdown items={item.dropdown} parentName={item.name}/>}
                </div>
              ))}
            </nav>
          </div>
          <div className="hidden md:block">
             <Link to="/contact" className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 transition-colors">
                Consult an Expert
              </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
              <span className="sr-only">Open main menu</span>
              {isOpen ? <CloseIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             {navItems.map((item) =>
                item.dropdown ? (
                  <MobileDropdown key={item.name} item={item} closeMenu={() => setIsOpen(false)} />
                ) : (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-md text-base font-medium ${
                        isActive ? 'bg-gray-700 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                )
              )}
               <Link to="/contact" onClick={() => setIsOpen(false)} className="block w-full text-center mt-4 px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 transition-colors">
                Consult an Expert
              </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
