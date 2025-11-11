import data from "./data";
const { Component } = require("react");

class Task extends Component {
    constructor() {
        super();
        this.state = {
            counter: 0
        }
    };

    increment = () => {
        this.setState({ counter: this.state.counter + 1 });
    }

    // add = () => {
    //     let Name = this.current.value;
    //     let Age = this.current.value;
    //     let salary = this.current.value
    //     let student = { Name, Age, salary };
    //     console.log(student);
    // }
    render() {
        const arr = [1, 3, 4, 56, 7, 8];


        return <><div><h1>Class Component</h1>
            <h1>counter: {this.state.counter}</h1>
            <button onClick={this.increment}>change</button>
            <h1>Name: {this.state.Name}</h1></div>
            {data.map((item) => <div>
                <p>{item.Name}</p>
                <p>{item.Age}</p>
                <p>{item.salary}</p>
            </div>)}
            <hr /><hr /><hr />
            {arr.map((item) =>
                <li>{item}</li>)}

            {/* <input type="text" ref={Name}></input>
            <input type="text" ref={Age}></input>
            <input type="text" ref={salary}></input>
            <button onSubmit={add}>Submit</button> */}
        </>

    }
}
export default Task;