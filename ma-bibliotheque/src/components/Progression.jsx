import {useState} from "react";

function Progression({title, totalPages}){
    const [pagesRead, setPagesRead] = useState(0);
    return (
        <article>
            <h2>{title}</h2>
            <p>{pagesRead} / {totalPages} pages</p>
            <progress value={pagesRead} max={totalPages}></progress>
            <button onClick={() => setPagesRead(Math.min(totalPages, pagesRead + 10))}>+10 pages</button>
            <button onClick={() => setPagesRead(Math.max(0, pagesRead - 10))}>-10 pages</button>
        </article>
    )
}


export default Progression