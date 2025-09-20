import React from "react";

function CounterButton(props) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter (Functional Components): {props.count}</h1>
      <button onClick={props.increment}>Increment</button>
      <button onClick={props.decrement} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
}

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <CounterButton
        count={this.state.count}
        increment={this.increment}
        decrement={this.decrement}
      />
    );
  }
}

export default App;