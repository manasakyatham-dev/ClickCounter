import { Component } from "react";
import './index.css'

class ClickCounter extends Component {

state = {count : 0}

onClick = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

    render() {
        return (
            <div className="click-counter-bg">
                <h1 className="counting">
                    The Button is clicked <br/>
                    <span className="span-color"> {this.state.count} </span> times
                </h1>
                <p className="increase-on-click">Click the button to increase the count</p>
                <button className="click-button" onClick={this.onClick}>Click Me!</button>
            </div>
        )
    }
}

export default ClickCounter