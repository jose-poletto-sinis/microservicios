import type { Route } from "./+types/root";
import "./app.css";
import "@progress/kendo-theme-default/dist/all.css";

export default function App() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Contenidos CMS</title>
      </head>
      <body>
        <div id="root">
          <h1>Contenidos CMS</h1>
          <p>Microservicio de gestión de contenidos</p>
        </div>
      </body>
    </html>
  );
}
