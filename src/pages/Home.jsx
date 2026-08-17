
import React from 'react'
import Profile from "../Profile";

const Home = ({profile}) => {
  return (
    <div>
      <Profile user={profile}/>
    </div>
  )
}

export default Home
