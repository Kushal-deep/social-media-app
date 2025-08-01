

import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { userLogOut } from '../services/auth';
import { getAuthToken } from '../helpers/localstorage';
import { toast } from 'react-toastify';
import { UseAuth } from './context/AuthContext';
import { FaBars, FaTimes } from 'react-icons/fa';


const Navbar = () => {
  const NavBarItem = [
    { label: "Home", path: '/' },
    { label: "Create Post", path: "/create-post" },
    { label: "My-Posts", path: "/my-posts" },
    { label: "Profile", path: "/user-profile" }
  ];

  const { user, setUser } = UseAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // NEW: menu toggle

  const handleLogOut = async () => {
    const token = getAuthToken();
    if (!token || !user) {
      toast.error("Something went wrong");
      return;
    }

    try {
      const response = await userLogOut(token);
      if (!response?.data?.success) {
        toast.error(response?.data?.message);
        return;
      }
      toast.success(response?.data?.message);
      setUser(null);
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error("Something went wrong!!");
    }
  };

  return (
    <div className='bg-[#321b15] text-white px-6 py-4 flex justify-between items-center'>
      {/* Logo or Site Name */}
      <div className='text-xl font-bold'>Social App</div>

      {/* Hamburger Menu Icon */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes size={24 }/> : <FaBars size={24} />}
      </button>

      {/* Nav Items */}
      <ul className={`flex flex-col md:flex-row gap-4 md:gap-6 absolute md:static bg-[#321b15] md:bg-transparent top-[60px] left-0 w-full md:w-auto p-4 md:p-0 z-10 transition-all duration-300 ${isOpen ? 'block' : 'hidden md:flex'}`}>
        {NavBarItem.map((elem, index) => (
          <li key={index} className='h-[35px] md:h-[31px] w-full md:w-[90px] bg-[#573027] flex justify-center items-center rounded md:rounded-none'>
            <NavLink to={elem.path} onClick={() => setIsOpen(false)}>{elem.label}</NavLink>
          </li>
        ))}
        {user && (
          <li className="md:hidden">
            <button 
              className="bg-[#ECE5D8] text-[#321b15] px-4 py-1 rounded-md w-full"
              onClick={handleLogOut}>
              Logout
            </button>
          </li>
        )}
      </ul>

      {/* Logout button (desktop only) */}
      {user && (
        <div className="hidden md:flex items-center gap-4">
          <h3 className="text-sm font-medium">{user?.name}</h3>
          <button 
            className="bg-[#ECE5D8] text-[#321b15] px-4 py-1 rounded-md hover:bg-[#d8cec0] transition"
            onClick={handleLogOut}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
