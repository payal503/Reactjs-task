import { useRef, useState } from "react";
import friendList from "./friendList";

function Task3() {
    const [friendLists, setFriend] = useState(friendList);
    var id = useRef("");
    var name = useRef("");
    var age = useRef("");
    var mobile = useRef("");


    const remove = (id) => {
        var friend = friendList.findIndex(data => data.id == id)
        friendList.splice(friend, 1);
        setFriend([...friendList]);
    }

    const addFriend = () => {
        let friendName = name.current.value;
        let friendAge = age.current.value;
        let contact = mobile.current.value;
        let Id = id.current.value;
        let newFriend = { id: Id, name: friendName, age: friendAge, mobile: contact };
        setFriend([...friendLists, newFriend]);
        console.log(friendLists);

    }

    const shown = (name) => {
        alert(name);
    }

    return <>
        <div className="container">
            <div className="mt-4">
                <input placeholder="Name" ref={name} className="form-control" />
            </div>
            <div className="mt-4">
                <input placeholder="Age" ref={age} className="form-control" />
            </div>
            <div className="mt-4">
                <input placeholder="Contact" ref={mobile} className="form-control" />
            </div>
            <div className="mt-4">
                <input placeholder="id" ref={id} className="form-control" />
            </div>
            <button className="btn btn-primary mt-4" onClick={addFriend}>Add Friend</button>
            <table className="table table-hover">
                <thead><tr className="text-center">
                    <th>S.No</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Contact</th>
                    <th>Delete</th>
                </tr></thead>
                <tbody>
                    {friendLists.map((item, index) =>
                        <tr className="text-center">
                            <td>{index + 1}</td>
                            <td onClick={() => shown(item.name)}>{item.name}</td>
                            <td>{item.age}</td>
                            <td>{item.mobile}</td>
                            <td><button className="form-control" onClick={() => remove(item.id)}>Delete</button></td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </>
}
export default Task3;