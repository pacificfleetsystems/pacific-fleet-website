import { Route, Switch } from "wouter";
import Home from "@/pages/Home";
import Technology from "@/pages/Technology";
import Industries from "@/pages/Industries";
import Pricing from "@/pages/Pricing";
import Calculator from "@/pages/Calculator";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Quote from "@/pages/Quote";
import UseCases from "@/pages/UseCases";

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/technology" component={Technology} />
      <Route path="/industries" component={Industries} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/quote" component={Quote} />
      <Route path="/use-cases" component={UseCases} />
      {/* Fallback */}
      <Route component={Home} />
    </Switch>
  );
}

export default App;
