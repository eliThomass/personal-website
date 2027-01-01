import portrait from '../assets/portrait.jpg';
import TypedText from '../components/TypedText';
import { bio, greeting, skills } from '../data/content';

const leftPins = ['Python', 'C/C++', 'React.js', 'FastAPI', 'SQL', 'Docker'];
const rightPins = ['Neo4j', 'RBAC', 'LLM Evals', 'JWT', 'Django', 'Linux'];

function Pins({ items, side }) {
  return <ul className={`pins ${side}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Home() {
  return (
    <div className="wrap page">
      <div className="hero">
        <div>
          <h1><TypedText text={greeting} /></h1>
          {bio.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="chip">
          <Pins items={leftPins} side="left" />
          <div className="die">
            <img src={portrait} alt="Eli Thomas" />
            <p>Elias Thomas<br />B.S. Computer Science<br />Cal State Fullerton</p>
          </div>
          <Pins items={rightPins} side="right" />
        </div>
      </div>
      <h2>My skills</h2>
      <dl className="specs">
        {skills.map(({ name, items }) => (
          <div key={name}><dt>{name}</dt><dd>{items.join(', ')}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export default Home;
