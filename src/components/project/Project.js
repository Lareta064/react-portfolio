import "./style.css"
// import project01 from "../../img/projects/01.jpg";
// import project02 from "../../img/projects/02.jpg";
// import project03 from "../../img/projects/03.jpg";
// import project04 from "../../img/projects/04.jpg";
// import project05 from "../../img/projects/05.jpg";
// import project06 from "../../img/projects/06.jpg";
const ProjectComponent = ({id, img, title}) => {
	return ( 
		<li className="project" id={id}>
			<a href="./project-page.html">
				<img src={img} alt="Project img" className="project__img" />
				<h3 className="project__title">{title}</h3>
			</a>
		</li>
	 );
}

export default ProjectComponent;