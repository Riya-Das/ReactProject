const UserCard = ({name, role, experience}) => {
    return(
        <div>
        <p>Name: {name}</p>
        <p>Role: {role}</p>
        <p>Experience: {experience}</p>
        </div>
    );
};
export default UserCard;