import hljs from "highlight.js/lib/core";
import jsonLanguage from "highlight.js/lib/languages/json";
import "highlight.js/styles/github-adaptive.css";
import "./Demo.css";

hljs.registerLanguage("json", jsonLanguage);

type RequestContext = {
  method: string;
  scheme: string;
  host: string;
  path: string;
  query: string;
  protocol: string;
  remoteAddr: string;
  clientIP: string;
  headers: Record<string, string[]>;
};

function readContext(): RequestContext | null {
  try {
    const text = document.getElementById("request-context")?.textContent;
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

export default function Demo() {
  const context = readContext();

  if (!context) {
    return (
      <p>
        Request context is unavailable. Serve this page with Caddy&apos;s{" "}
        <code>templates</code> handler enabled.
      </p>
    );
  }

  const fields: [string, string][] = [
    ["Method", context.method],
    ["Scheme", context.scheme],
    ["Host", context.host],
    ["Path", context.path],
    ["Query", context.query || "—"],
    ["Protocol", context.protocol],
    ["Remote address", context.remoteAddr],
    ["Client IP", context.clientIP],
  ];
  const raw = JSON.stringify(context, null, 2);
  const highlighted = hljs.highlight(raw, { language: "json" }).value;

  return (
    <>
      <h1>Request context</h1>
      <p>Captured from the current request.</p>

      <section>
        <h2>Request</h2>
        <dl className="demo-fields">
          {fields.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Headers</h2>
        <table className="demo-headers">
          <thead>
            <tr>
              <th>Name</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(context.headers).map(([name, values]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{values.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Raw JSON</h2>
        <pre>
          <code
            className="hljs"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </pre>
      </section>
    </>
  );
}
