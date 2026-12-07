import { useState } from 'react'

function Login({ navigate }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <span>Welcome back</span>
        <div className="auth-art-window"><i /><b /></div>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="eyebrow">Your EasyNest</span>
        <h1>Sign in</h1>
        {submitted ? (
          <div className="auth-success" role="status">You are signed in. Welcome back!</div>
        ) : null}
        <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
        <label>Password<input type="password" name="password" placeholder="Enter your password" minLength="6" required /></label>
        <button className="primary-button" type="submit">Sign in</button>
        <p>New to EasyNest? <button type="button" onClick={() => navigate('register')}>Create an account</button></p>
      </form>
    </section>
  )
}

export default Login
