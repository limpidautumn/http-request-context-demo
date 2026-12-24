const licenses = [
  ["Project", "project"],
  ["React", "react"],
  ["React DOM", "react-dom"],
  ["Scheduler", "scheduler"],
  ["Heroicons", "heroicons"],
  ["highlight.js", "highlight.js"],
];

export default function About() {
  return (
    <>
      <h1>About</h1>
      <h2>Project</h2>
      <p>
        <a
          href="https://github.com/limpidautumn/http-request-context-demo"
          target="_blank"
          rel="noreferrer"
        >
          http-request-context-demo
        </a>{" "}
        by{" "}
        <a
          href="http://github.com/limpidautumn"
          target="_blank"
          rel="noreferrer"
        >
          LimpidAutumn
        </a>
      </p>
      <h2>Licenses</h2>
      <ul>
        {licenses.map(([name, file]) => (
          <li key={file}>
            <a href={`/licenses/${file}.txt`} target="_blank" rel="noreferrer">
              {name} License
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
