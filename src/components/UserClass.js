import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      count2: 1,
      userInfo: {
        name: "there is no name",
        location: "there is no location",
        avatar_url: "http://dummy-photo"
      }
    };
    // console.log("printed child constructor");
  }

  async componentDidMount() {
    // console.log("child component did mount");

    const data = await fetch(
      "https://api.github.com/users/Balavenkatesh-sivalingam"
    );
    const json = await data.json();
this.setState({
  userInfo: json
});

    console.log(json);
  }

  render() {
    // const { name, location } = this.props;
    // const { count, count2 } = this.state;
    const { name, location , avatar_url} = this.state.userInfo;
    // console.log("printed child render");
    return (
      <div className="userCard">
        {/* <h1>
          <button
            className="btn"
            onClick={() => {
              this.setState({
                count: count + 10,
                count2: count + 10,
              });
            }}
          >
            Count+:
          </button>
          <button
            className="btn-clear"
            onClick={() => {
              this.setState({
                count: (this.state.count = 0),
                count2: (this.state.count2 = 0),
              });
            }}
          >
            Clear
          </button> */}
        {/* {count} */}
        {/* </h1> */}
        {/* <h1>Count2: {count2}</h1> */}
        <img src={avatar_url} />
        <h1>Name: {name} </h1>
        <h3>Location: {location}</h3>
        <h4>Contact: @balamern</h4>
      </div>
    );
  }
}

export default UserClass;
