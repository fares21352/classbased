import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "fares azzouz",
        bio: "A passionate web developer who loves React.",
        profession: "Full Stack Developer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
  }

  // Lifecycle method: runs once when the component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  // Lifecycle method: runs when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, timeSinceMounted } = this.state;

    return (
      <div className="App">
        <h1>Class-Based Component Example</h1>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile">
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <h4>{Person.profession}</h4>
          </div>
        )}

        <p>Time since mounted: {timeSinceMounted} seconds</p>
      </div>
    );
  }
}

export default App;
