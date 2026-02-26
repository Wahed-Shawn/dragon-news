import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {
    const { createUser, setUser, updateUser } = use(AuthContext)
    const [nameError, setNameError] = useState('')
    const navigate = useNavigate()
    // console.log(createUser)

    const handleRegister = e => {
        e.preventDefault()
        const name = e.target.name.value
        const photoUrl = e.target.photoUrl.value
        const password = e.target.password.value
        const email = e.target.email.value

        if (name.length < 5) {
            setNameError('Name should be more than 5 characters')
        }
        else {
            setNameError('')
        }

        createUser(email, password)
            .then(result => {
                updateUser({ displayName: name, photoURL: photoUrl })
                    .then(() => {
                        setUser(result.user)
                        navigate('/')
                    })
                    .catch(error => [
                        console.log(error)
                    ])
            })
            .catch(error => {
                console.log(error.message)
            })
        // console.log({ name, email, photoUrl, password })
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className='text-center font-bold text-2xl py-6 border-b border-base-300'>Register your account</h1>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Your Name</label>
                        <input name='name' type="text" className="input" placeholder="Name" />
                        {nameError && <p className='text-red-500 text-xs'>{nameError}</p>}
                        <label className="label">Photo URL</label>
                        <input name='photoUrl' type="text" className="input" placeholder="Photo URL" />
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" />
                        <div className='flex items-center gap-2.5 mt-3'><input type="checkbox" className="checkbox checkbox-md" /><span>Accept Term & Conditions</span></div>
                        <button type='submit' className="btn btn-neutral bg-primary border-0 mt-4">Register</button>
                    </fieldset>
                    <p className='text-center font-semibold text-accent py-4'>Already Have An Account ? <Link to='/auth/login' className='text-secondary'>Login</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Register;