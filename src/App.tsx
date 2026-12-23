import Card from "./components/Card";
import Header from "./components/Header";
import About from "./pages/About";
import Test from "./pages/Test";
import "./App.css";

const path = window.location.pathname.replace(/\/$/, "");
const Page = path === "/about" ? About : Test;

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
