

function Book({title, author, status}){
    return (
        <article>
            <h2>{title}</h2>
            <p>{author}</p>
            <p>{status}</p>
        </article>
    )
}

export default Book;
