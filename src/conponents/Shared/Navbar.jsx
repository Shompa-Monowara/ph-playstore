import React from 'react';
import logoimg from '../../assets/images/logo (1).png'
import { Link, NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa";
import MyNavLink from './MyNavLink';
const Navbar = () => {
    const navItems = [
        {
            path: "/",
            text: "Home",
        },
        {
            path: "/apps",
            text: "Apps"
        },
        {
            path: "/installapps",
               text: "Installation",

        },
         {
            path: "/dashboard",
               text: "Dashboard",

        }
    ]
    return (
        <nav className='bg-white shadow py-2'>
            <div className='flex justify-between gap-4 items-center  container mx-auto'>
                  <img src={logoimg} alt="" className='w-[50px]'/>
                 <ul className='flex justify-between gap-2 items-center'>
                 {
                    navItems.map((item, index)=><MyNavLink key={index} to={item.path}> {item.text}</MyNavLink>)
                 }
                {/* <li>
                    <MyNavLink to={"/"}>Home</MyNavLink>
                    </li>
                <li>
                    <MyNavLink to={"/apps"}>Apps</MyNavLink>
                    </li>
                <li>
                    <MyNavLink to={"/installapps"}>Installation</MyNavLink>
                </li> */}
            </ul>
            <button className="btn bg-purple-500 text-white"><FaGithub />
              Contributor</button>
            </div>
            
           
        </nav>
    );
};

export default Navbar;