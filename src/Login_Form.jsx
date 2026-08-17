import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending request...');

    try {
      const response = await fetch("https://api.example.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          username: userName,
          password: password,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Success:", data);
        setStatus('Login successful!');
      } else {
        setStatus('Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error("Error during POST request:", error);
      setStatus('Network error. Failed to send data.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email: </label>
        <input 
          id="email"
          type="email" 
          placeholder="Enter your email..." 
          required 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />

        <br />

        <label htmlFor="username">Username: </label>
        <input 
          id="username"
          type="text" 
          placeholder="Enter your username..." 
          required 
          value={userName} 
          onChange={(e) => setUserName(e.target.value)} 
        />

        <br />

        <label htmlFor="password">Password: </label>
        <input 
          id="password"
          type="password" 
          placeholder="Enter your password..." 
          required 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />

        <br />

        <button type="submit">Log In</button>

      </div>
    </form>
  );
}

export default LoginForm;