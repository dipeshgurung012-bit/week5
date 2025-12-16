import logo from './logo.svg';
import './App.css';
import GreetingElement from './myGreetingApp';
import GreetingElementwithProp from './mygreetingprop';

function App() {
  return (
    <div className="App">
      <h1>Dipesh Gurung</h1>
      <GreetingElement />
      <GreetingElementwithProp/>
    </div>
  );
}

export default App;
