import { useState, useEffect } from "react";
const useFetch = (url) => {
    const [blog, setBlog] = useState(null);
    const [isPending, setIsPending] = useState(true);


    useEffect(() => {
        fetch(url)
        .then(res => {
            return res.json();
        }).then((data) => {
            console.log(data);
            setBlog(data);
            setIsPending(false)
        }).catch(err => {
            console.log(err.message);
            
        })
    }, [url]);

    return { blog, isPending };
}

export default useFetch;