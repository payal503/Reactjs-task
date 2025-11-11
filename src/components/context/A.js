import { createContext } from "react";
import C from "./C";

export const context = createContext();
function A() {
    return <>
        <context.Provider value={{ data: "It is context Example..." }}>
            <C></C>
        </context.Provider >
    </>
}
export default A;

