// The capstone has no screenshot yet, so it gets a diagram.
function SignalDiagram() {
  return (
    <svg className="media diagram" viewBox="0 0 800 400" role="img" aria-label="Recording devices emit Wi-Fi and Bluetooth signals to several ESP32 capture nodes, which feed a backend and dashboard">
      <g className="diagram-lines">
        <rect x="40" y="120" width="190" height="160" rx="12" strokeDasharray="8 6" />
        {[50, 162, 274].map((y) => <rect key={y} x="310" y={y} width="180" height="76" rx="12" />)}
        <rect x="570" y="70" width="190" height="110" rx="12" />
        <rect x="570" y="240" width="190" height="90" rx="12" />
        <path strokeDasharray="4 6" d="M230 170 310 88M230 200H310M230 230 310 312" />
        <path d="M490 88 570 115M490 200 570 130M490 312 570 150M665 180V240" />
      </g>
      <g className="diagram-text">
        <text x="135" y="178">Recording</text>
        <text x="135" y="207">devices</text>
        <text x="400" y="96">ESP32 1</text>
        <text x="400" y="208">ESP32 2</text>
        <text x="400" y="320">ESP32 N</text>
        <text x="665" y="118">Backend</text>
        <text x="665" y="293">Dashboard</text>
        <text x="135" y="242" className="small">Wi-Fi / BLE</text>
        <text x="665" y="150" className="small">FastAPI + SQL</text>
      </g>
    </svg>
  );
}

function ProjectMedia({ project }) {
  if (!project.image) return <SignalDiagram />;
  const [width, height] = project.imageSize;
  return <img width={width} height={height} className="media" src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" />;
}

export default ProjectMedia;
