import { useState } from "react";

function StopWatch() {

    const [hour, setHour] = useState(0);
    const [min, setMin] = useState(0);
    const [sec, setSec] = useState(0);
    const [ms, setMs] = useState(0);
    const [timer, setTimer] = useState("");

    const stop = () => {
        clearInterval(timer);
    }

    const start = () => {
        clearInterval(timer);
        var temp = setInterval(() => {
            setMs((ms) => ms + 1);
            setTimer(temp);
        }, 10);
    }

    const reset = () => {
        setMs((ms) => ms = 0);
        setSec((sec) => sec = 0);
        setMin((min) => min = 0);
        setHour((hour) => hour = 0);
    }

    if (ms == 100) {
        setSec((sec) => sec + 1);
        setMs((ms) => ms = 0);
    }

    if (sec == 60) {
        setMin((min) => min + 1);
        setSec((sec) => sec = 0);
    }

    if (min == 60) {
        setHour((hour) => hour + 1);
        setMin((min) => min = 0);
    }



    return <>
        <div className="container">
            <h3>StopWatch</h3>
            <div className="d-flex">
                <div className="col-3 btn btn-outline-danger">Hour : {hour}</div>
                <div className="col-3 btn btn-outline-danger">Min : {min}</div>
                <div className="col-3 btn btn-outline-danger">Sec : {sec}</div>
                <div className="col-3 btn btn-outline-danger">MiliSecond : {ms}</div>
            </div>
            <button className="btn btn-primary mt-3 ml-2" onClick={start}>Start</button>
            <button className="btn btn-success mt-3" onClick={stop}>Stop</button>
            <button className="btn btn-secondary mt-3" onClick={reset}>Reset</button>
        </div>
    </>
}

export default StopWatch;