import Welcome from "./Welcome";
import Counter from "./Counter";
import Profile from "./Profile";
import ToDoList from "./ToDoList";
import LoginForm from "./Login_Form";
import UserList from "./UserList";
import UserProfile from "./UserProfile";
import { useState } from "react";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import { UserProvider } from "./Context/UserContext";
import { ThemeProvider } from "./Context/ThemeContext";
import InputField from "../InputFiled";
import { Routes, Route } from "react-router-dom";

function App() {
  const profile = {
    name: "Wayne",
    age: 23,
  };

  const [user, setUser] = useState({
    name: "Wayne",
    role: "admin",
    unReadNotifications: 4,
  });

  return (
    <>
      <ThemeProvider>
        <UserProvider>
          <Navbar />

          <Routes>

            <Route path="/login" element={<LoginForm />} />
          </Routes>

          {/* <Navbar user={user} onLogin={handleLogin} onLogout={handleLogout}/> */}

          {/* <Welcome user={profile} /> 
     <button onClick={() => setUser(null)}>Set State</button>
    <Home user={profile}/>
    <Counter/>
     <Profile/>
    <ToDoList/>
    <LoginForm/> 
    <LoginForm/>  
    <UserList/> */}
          <InputField />
          <UserProfile userId={5} />


        </UserProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
