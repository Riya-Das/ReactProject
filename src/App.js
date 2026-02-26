//1. Import statement(If needed)
import './App.css';
import PortfolioCard from './Components/PortfolioCard.js';
import WelcomeMessage from './WelcomeMessage.js'; 
import UserCard from './Components/UserCard.js';
//2. Component function(always start with capital letter)
const App=()=>{
  // 3. Javascript goes here
  const name1="Riya";
  const moto="Learm React before April";
  const today_date="30 Jan 2026";
  const Total_days=60;
  const days_waasted=25;
  //4. Return JSX(UI)
    const users=[
      {
        name: "Riya",
        role: "Frontend Developer",
        experience: "3.5 years"
      },
       {
        name: "Aman",
        role: "Backend Developer",
        experience: "2 years"
      },
       {
        name: "Neha",
        role: "QA Engineer",
        experience: "4 years"
      }
    ];

  return(
    <div className="App">
      <h1>My react journey starts here!!!</h1>
      <p>"I will {moto}  - {name1}"</p>
      <br></br>
      <p>{today_date}</p>
      <p>Days Remaining= {Total_days-days_waasted}</p>
      <WelcomeMessage/>
      <PortfolioCard/>
      <div>
      {users.map((user, index)=>(
        <UserCard
        key={index}
        name={user.name}
        role={user.role}
        experience={user.experience}
      />
      ))}
      </div>
    </div>
  )
}
//5. Export function so that other files can use it
export default App;