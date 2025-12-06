import Card, { CardBody } from "./components/Card";
import List from "./components/List";

function App() {
  const list = ["Goku", "Vegeta", "Gohan", "Trunks", "Piccolo"];
  return (
    <Card>
      <CardBody
        title={"Hello Word"}
        text={"This is the message of this component"}
      />
      <List data={list} />
    </Card>
  );
}

export default App;
