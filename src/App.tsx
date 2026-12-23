import Card from "./components/Card";
import Header from "./components/Header";
import Test from "./pages/Test";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Card>
          <Test />
        </Card>
      </main>
    </>
  );
}
