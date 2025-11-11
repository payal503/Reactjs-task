import { useRef, useState } from "react";

function Task2() {
    var [count, setCounter] = useState(0);
    var [student, setStudent] = useState();
    var name = useRef("");
    var age = useRef(null);
    var salary = useRef(null);

    const add = () => {
        let studentname = name.current.value;
        let studentAge = age.current.value;
        let studentsalary = salary.current.value
        let studentList = { Name: studentname, Age: studentAge, Salary: studentsalary };
        console.log(studentList);
    }
    const increment = () => {
        setCounter((count) => count + 1);
    }


    return <>
        <div className="d-flex"><h1>counter: {count}</h1>
            <button onClick={increment} className="btn btn-primary mt-2 mb-3" style={{ marginLeft: "2vw" }}>+</button></div>

        <input type="text" ref={name} className="btn btn-outline-danger mb-3"></input>
        <input type="text" ref={age} className="btn btn-outline-danger mb-3"></input>
        <input type="text" ref={salary} className="btn btn-outline-danger mb-3"></input>
        <button onClick={add} className="btn btn-outline-success mb-3" style={{ marginLeft: "2vw" }}>Submit</button>
    </>
}

export default Task2;