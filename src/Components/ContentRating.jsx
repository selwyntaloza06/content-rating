import React, { Component } from "react";
import "./ContentRating.css";

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLikes: () => {
        this.setState((prevState) => ({
          likes: prevState + 1,
        }));
      },
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState + 1,
        }));
      },
    };
  }
  render() {
    return (
      <>
        <h1>Text Content Rating</h1>
      </>
    );
  }
}

export default ContentRating;
