import Card from "./components/Card";
import Header from "./components/Header";
import About from "./pages/About";
import Demo from "./pages/Demo";
import "./App.css";

const path = window.location.pathname.replace(/\/$/, "");
const Page = path === "/about" ? About : Demo;

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Card>
          <Page />
        </Card>
      </main>
    </>
  );
}
