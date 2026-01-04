
// import project01 from "../img/projects/01.jpg";
import ProjectComponent from "../components/project/Project";
import {projectsArray} from "../helpers/projectsList.js";


const ProjectPage = () => {
	return ( 
		
		<main className="section">
			<div className="container">
				<h2 className="title-1">Projects</h2>
				<ul className="projects">
				{projectsArray.map((card)=>{
					return (

						<ProjectComponent key={card.id}  id={card.id} title={card.title} img={card.img}/>
					)
				})}
			
				</ul>
			</div>
		</main>
	);
	
}
 
export default ProjectPage;