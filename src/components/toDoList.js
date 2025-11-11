import { useState } from "react";
import data from "./toDoListData";
import { useRef } from "react";


function ToDoList() {
    let [ToDoList, setToDoList] = useState(data);
    let [defaultStatus, setDefaultStatus] = useState("active");
    let [activeStatus, setActiveStatus] = useState();
    let [deactiveStatus, setDeactiveStatus] = useState();


    let [priorities] = useState([{ id: 1, priority: "high" }, { id: 2, priority: "normal" }, { id: 3, priority: "low" }])

    let task = useRef("");
    let priority = useRef("");

    const addTask = () => {
        let taskName = task.current.value;
        let priorityId = priority.current.value;
        let date = new Date().toString().substring(4, 15).replaceAll(' ', '-');
        let status = "active";
        let id = ToDoList.length + 2;
        let newTask = { id, title: taskName, pid: priorityId, date, status };
        setToDoList([...ToDoList, newTask]);
    }

    const checkStatus = (status) => {
        activeStatus = !activeStatus;
        deactiveStatus = !deactiveStatus;
        setDefaultStatus(status)
        setActiveStatus(activeStatus);
        setDeactiveStatus(deactiveStatus);
    }

    const deleteTask = (id) => {
        let index = ToDoList.findIndex(data => data.id == id);
        ToDoList.splice(index, 1);
        setToDoList([...ToDoList]);
    }

    const changeState = (status, id) => {
        let task = ToDoList.find((task) => task.id == id);
        task.status = status;
        setToDoList([...ToDoList]);
    }

    return <>
        <div className="container">
            <div className="row p-2">
                <div className="col-md-12 text-center ">
                    <h1 className="bg-danger text-white">TO DO LIST </h1>
                </div>
            </div>
            <div className="row mt-2">
                <div className="col-md-5">
                    <input ref={task} className="form-control" placeholder="Enter the task" />
                </div>
                <div className="col-md-5 offset-2">
                    <select className="form-control">
                        <option>High</option>
                    </select>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-md-2">
                    <button onClick={addTask} className="btn btn-outline-primary">Add Task</button>
                </div>
                <div className="col-md-2 offset-4">
                    <button onClick={() => checkStatus("active")} className="btn btn-outline-warning"> Active {ToDoList.filter((task) => task.status == "active").length}</button>
                </div>
                <div className="col-md-2">
                    <button onClick={() => checkStatus("deactive")} className="btn btn-outline-warning"> Deactive {ToDoList.filter((task) => task.status == "deactive").length}</button>
                </div>
            </div>
            <table className="table mt-5">
                <thead>
                    <tr>
                        <th>S. No.</th>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Priority</th>
                        <th>Operation</th>
                        <th>Deletes</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        ToDoList.sort((item1, item2) => { return item1.pid - item2.pid })
                            .filter((item) => item.status == defaultStatus)
                            .map((task, index) => <tr style={{
                                backgroundColor: task.pid == 1 ? '#ADD8E6' : task.pid == 2 ? 'grey' : ''
                            }}>
                                <td>{++index}</td>
                                <td>{task.title}</td>
                                <td>{task.date}</td>
                                <td> {priorities.find((taskPriority) => (taskPriority.id == task.pid)).priority}
                                </td>
                                <td>{
                                    task.status == "active" ?
                                        <button className="btn btn-danger"
                                            onClick={() => changeState('deactive', task.id)}>
                                            Deactive</button> :
                                        <button className="btn btn-success"
                                            onClick={() => changeState('active', task.id)}>
                                            Active</button>
                                }</td>
                                <td>
                                    <button className="btn btn-outline-warning"
                                        onClick={() => deleteTask(task.id)}>
                                        Delete</button>
                                </td>
                            </tr>)
                    }
                </tbody>
            </table>
        </div>
    </>
}
export default ToDoList;