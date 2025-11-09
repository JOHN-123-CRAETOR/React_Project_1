


function ProfilePicture(){

const imageUrl = './src/assets/original.jpeg'

const handleClick = (e) => e.target.style.display = "none";

return(<img onClick={handleClick} src={imageUrl} />);
}
export default ProfilePicture;