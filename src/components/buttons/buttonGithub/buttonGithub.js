import "./style.css";
import gitHubIcon from "./gitHub-black.svg";
const ButtonGitHub = ({link}) => {
	return (  
		<a href={link} className="btn-outline">
			<img src={gitHubIcon} alt="icon" />
			GitHub repo
		</a>
	);
}
 
export default ButtonGitHub;