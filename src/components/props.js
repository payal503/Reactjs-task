
import { useState } from "react";
import Child from "./child";

function Task8() {

    const data = "Payal";
    const [item, setrItem] = useState("");

    const parentComData = (data) => {
        setrItem(data);
    }

    return <>
        <div><h1>Parent components:{item}</h1>
            {/* <Child data1={data} /> */}
            <Child dataToChild={parentComData} />
        </div>
    </>
}

export default Task8;
