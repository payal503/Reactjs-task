import { useContext } from "react";
import { context } from "./A";

function C() {
    const { data } = useContext(context);
    return <>
        <div>
            <h2>C here</h2>
            <h2>context : {data}</h2>
        </div>
    </>
}

export default C;