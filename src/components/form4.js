import { useRef, useState } from "react";
import studentList from "./studentList";

function Task4() {
    const [student, setStudent] = useState(studentList);
    let id = useRef(null);
    let rollNo = useRef(null);
    let name = useRef("");
    let email = useRef("");
    let city = useRef("");
    let branch = useRef("");
    let sub1 = useRef(null);
    let sub2 = useRef(null);
    let sub3 = useRef(null);

    const remove = (id) => {
        let index = student.findIndex(data => data.id = id);
        student.splice(index, 1);
        setStudent([...student]);
        alert(student);
    }


    const addStudent = () => {
        let Id = id.current.value * 1;
        let RollNo = rollNo.current.value * 1;
        let Name = name.current.value;
        let Email = email.current.value;
        let City = city.current.value;
        let Branch = branch.current.value;
        let Sub1 = sub1.current.value * 1;
        let Sub2 = sub2.current.value * 1;
        let Sub3 = sub3.current.value * 1;
        let newStudent = { id: Id, rollNo: RollNo, name: Name, email: Email, city: City, branch: Branch, sub1: Sub1, sub2: Sub2, sub3: Sub3 };
        console.log(newStudent);
        console.log("cvbnkhghjkljhvjklvbjk");

        setStudent([...studentList, newStudent]);
        console.log(student);
    }

    return <>
        <div className="container">
            <div className="row">
                <div className="col-6">
                    <input className="form-control mt-4" placeholder="id" ref={id} />
                    <input className="form-control mt-4" placeholder="Enter RollNo" ref={rollNo} />
                    <input className="form-control mt-4" placeholder="Enter Name" ref={name} />
                    <input className="form-control mt-4" placeholder="Enter Email" ref={email} />
                    <input className="form-control mt-4" placeholder="Enter City" ref={city} />
                </div>
                <div className="col-6">

                    <select className="form-control mt-4" ref={branch} placeholder="Enter Branch">
                        <option value='0'>Select Branch</option>
                        <option value='PCM'>PCM</option>
                        <option value='PCB'>PCB</option>
                    </select>

                    < input className="form-control mt-4" placeholder="Enter Sub1" ref={sub1} />
                    <input className="form-control mt-4" placeholder="Enter Sub2" ref={sub2} />
                    <input className="form-control mt-4" placeholder="Enter Sub3" ref={sub3} />
                </div>
            </div>
            <button className="btn btn-success mt-3 ml-2" onClick={addStudent}>Add</button>
            <table className="table table-hover mt-5">
                <thead className="text-center">
                    <tr >
                        <th>S.No</th>
                        <th>RollNo</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Branch</th>
                        <th>Sub1</th>
                        <th>Sub2</th>
                        <th>Sub3</th>
                        <th>Delete</th>
                        <th>Edit</th>
                    </tr>
                </thead>
                <tbody className="text-center">
                    {student.map((item, index) =>
                        <tr>
                            <td>{index + 1}</td>
                            <td>{item.rollNo}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.city}</td>
                            <td>{item.branch}</td>
                            <td>{item.sub1}</td>
                            <td>{item.sub2}</td>
                            <td>{item.sub3}</td>
                            <td><button className="btn btn-danger" onClick={() => remove(item.id)}>Delete</button></td>
                            <td><button className="btn btn-primary">Edit</button></td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    </>
}

export default Task4;