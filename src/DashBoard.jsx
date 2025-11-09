


function DashBoard(props){

if(props.isLoggedIn){
   return(
        <>
         <p className="welcome-message">Welcome {props.username}</p>
        <button>LogOut</button>
        </>
   );
}
   else{
   return(<>
     <p className="prompt-message">Please log in to continue</p>
        <button>LogIn</button>
    </>); 
   }
    



}
export default DashBoard;