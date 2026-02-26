//Components/PortfolioCard.js
import Avatar from "./Avatar";
import Bio from "./Bio";
import Header from "./Header";
import PersonalInfo from "./PersonalInfo";

function PortfolioCard(){
    return(
        <div className="portfolio-card">
            <Header/>
            <div className="card-content">
                 <Avatar/>            
                 <PersonalInfo/>
                 <Bio/>
            </div>
        </div>
    );
}
export default PortfolioCard;