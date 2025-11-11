import B1 from "./B1";

function A1() {
    const data = "Hello Props Drilling !";

    return <>
        <div><B1 data={data} /></div>
    </>
}
export default A1;