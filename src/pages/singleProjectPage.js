import ButtonGitHub from "../components/buttons/buttonGithub/buttonGithub";
import project02Big from "../img/projects/02-big.jpg";


const SingleProjectPage = () => {
	return ( 
			
		<main className="section">
			<div className="container">
				<div className="project-details">
					<h1 className="title-1">Video service</h1>

					<img src={project02Big} alt="img" className="project-details__cover" />

					<div className="project-details__desc">
						<p>Skills: React, Node.js, MongoDB</p>
					</div>

					<ButtonGitHub link="www.lareta.ru"/>

				</div>
			</div>
		</main>
	 );
}
 
export default SingleProjectPage;