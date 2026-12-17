

function Book({title, author, status, onMarkAsRead}){
    const classes = {"Lu": "lu", "En cours": "en-cours", "À lire": "a-lire"}
    return (
        <article>
            <h2>{title}</h2>
            <p>{author}</p>
            <span className={"badge " + classes[status]}>{status}</span>
            <button onClick={onMarkAsRead}>MarkAsRead</button>
        </article>
    )
}

export default Book;
