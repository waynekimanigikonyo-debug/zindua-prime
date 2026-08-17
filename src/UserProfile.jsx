import { useState, useEffect } from "react";

function UserProfile ({userId}){
    const [ user, setUser] = useState(null);
    useEffect( () => {
        const controller = new AbortController();

        async function loadUser(){
            try {
        const resp = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, { 
          signal: controller.signal
        });

        if (!resp.ok) {
          throw new Error(`HTTP Error: ${resp.status}`); 
        }

        const data = await resp.json(); 
        setUser(data);
      } catch (err) {
        if(err.name !== 'AbortError') console.error(err)
      }
      
    }
    loadUser();
    return () => controller.abort();
    }, [userId])

    return <div>{user ? <h3>{user.name}</h3> : <p> Loading Profile...</p>}</div>
}

export default UserProfile