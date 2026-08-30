export default function Entry(props) {
    console.log(props)
    return (
        <article className="journal-entry">

            <div className="main-image-container">
                <img className="main-image" src={props.img}
                alt="Photo"/>
            </div>

            <div>
                <span>
                    {props.place}
                </span>

                <a href="https://www.google.com/search?q=mount+fuji+location">
                    View on google maps.
                </a>

                <h2 className="entry-title">{props.title}</h2>

                <p className="trip-dates">
                    {props.dates}
                </p>

                <p className="entry-text">
                    {props.text}



















                    
                </p>
            </div>

        </article>
    )
}