import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    // Lifecycle logic if needed
  }

  render() {
    return (
      <div className="min-h-screen px-4 py-8 flex flex-col items-center justify-center bg-gradient-to-b from-white to-blue-50 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">About Us</h1>

        {/* Functional Component */}
        <div className="w-full max-w-md sm:max-w-lg md:max-w-xl mb-6 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <User
            name="Balavenkatesh MERN (function)"
            location="Tamil Nadu, Chennai (func)"
          />
        </div>
        
        {/* Class Component */}
        <div className="w-full max-w-md sm:max-w-lg md:max-w-xl p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <UserClass
            name="Balavenkatesh MERN (Class)"
            location="Tamil Nadu (class)"
          />
        </div>
      </div>
    );
  }
}

export default About;
