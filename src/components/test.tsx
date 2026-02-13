import { showURLSearchParams, showSpreadedObj } from "@/test/urlmaker"

const TestComponent = () => {
    const sp = showURLSearchParams()
    const sprdObj = showSpreadedObj({name: "ali", age: "23", email: "ali@gmail.com"})
    return (<div>
        <p>{sp}</p>
        <p>{JSON.stringify(sprdObj)}</p>
    </div>);
}

export default TestComponent;