
export const showURLSearchParams = () => {
    const sp = new URLSearchParams({
        name: "hasan",
        age: "23"
    })
    return sp.toString()
}

export const showSpreadedObj = (params: Record<string, string>) => {
    const spreadedObj = { father: "Jason", name: "Hossen", ...params }
    console.log(spreadedObj)
    return spreadedObj
}



