// function Child(props) {
//     return <>
//         <div><h1>Child component :{props.data1}</h1></div>
//     </>
// }


function Child({ dataToChild }) {

    const childComData = () => {
        let data = "Hello I from child";
        dataToChild(data);
    }
    return <>
        <div>
            <h2>Sending data from child component</h2>
            <button onClick={childComData}>send</button>
        </div>
    </>
}
export default Child;