

function UserGreeting(props){



return(props.greeting ? <p className="welcome-message">Welcome {props.username}</p> :
 <p className="prompt-message">Please log in to continue</p>);
}
export default UserGreeting