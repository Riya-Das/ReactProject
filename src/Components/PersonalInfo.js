//component/personalInfo.js
function PersonalInfo(){
    const name= "Riya Das";
    const role = "Frontend Developer";
    const location= "Bangalore, India"
    const emailid= "riyadas2010bgp@gmail.com";
    return(
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p className="email">{emailid}</p>
        </div>
    );
}
export default PersonalInfo;