import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Login = () => {
    const [error, setError] = useState('')
    const { logInUser } = use(AuthContext)
    const location = useLocation()
    const navigate = useNavigate()
    // console.log(location)

    const handleLogIn = e => {
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value

        logInUser(email, password)
            .then(result => {
                // console.log(result.user)
                navigate(location.state)
                setError('')
            })
            .catch(error => {
                console.log(error.message)
                setError(error.code)
                // alert(error.code)
            })
    }
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className='text-center font-bold text-2xl py-6 border-b border-base-300'>Login your account</h1>
                <form onSubmit={handleLogIn} className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input name='email' type="email" required className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input name='password' type="password" required className="input" placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>

                        {error && <p className='text-red-500 text-xs text-center'>{error}</p>}
                        <button className="btn btn-neutral bg-primary border-0 mt-4">Login</button>
                    </fieldset>
                    <p className='text-center font-semibold text-accent py-4'>Dont’t Have An Account ? <Link to='/auth/register' className='text-secondary'>Register</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Login;