import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from '../assets/user.png'
import { AuthContext } from '../provider/AuthProvider';

const NavBar = () => {
    const { user, logoutUser } = use(AuthContext)
    const hadleLogout = () => {
        logoutUser()
            .then(() => { console.log('log out') })
            .catch(error => {
                console.log(error)
            })
    }

    return (
        <div className='flex justify-between items-center'>
            <div className="">{user && user.email}</div>
            <div className="nav flex gap-4 text-accent">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className="login-btn flex gap-5 items-center">
                <img src={user ? user.photoURL : userImg} className='h-[3rem] w-[3rem] rounded-full object-cover' />
                {
                    user ? <button onClick={hadleLogout} className='btn bg-primary text-base-100 px-10'>Logout</button> : <Link to='/auth/login' className='btn bg-primary text-base-100 px-10'>Login</Link>
                }
            </div>
        </div>
    );
};

export default NavBar;