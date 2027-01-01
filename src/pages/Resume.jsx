import resume from '../assets/Elias_Thomas_Resume.jpg';

function Resume() {
  return (
    <div className="wrap page">
      <h1>Resume</h1>
      <img className="resume" src={resume} alt="Resume of Elias Thomas" />
    </div>
  );
}

export default Resume;
