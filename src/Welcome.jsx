function Welcome({user, name='Guest'}){
    return(
        <>
                <h2>{user.name} Welcome back to react</h2>
                <p>You are {user.age} old</p>

        </>
    )
} export default Welcome;