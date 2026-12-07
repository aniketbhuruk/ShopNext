import { useState } from 'react'

function Register({ navigate }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="auth-page">
      <div className="auth-art register-art">
        <span>Create your nest</span>
        <div className="auth-art-window"><i /><b /></div>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="eyebrow">Join EasyNest</span>
        <h1>Create account</h1>
        {submitted ? (
          <div className="auth-success" role="status">Account created successfully.</div>
        ) : null}
        <label>Full name<input type="text" name="name" placeholder="Your name" required /></label>
        <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
        <label>Password<input type="password" name="password" placeholder="At least 6 characters" minLength="6" required /></label>
        <button className="primary-button" type="submit">Create account</button>
        <p>Already have an account? <button type="button" onClick={() => navigate('login')}>Sign in</button></p>
      </form>
    </section>
  )
}

export default Register
