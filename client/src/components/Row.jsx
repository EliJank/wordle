import './Row.css';

const Row = ({gues, currentguess}) => {
if (currentGuess) {
    let letters = currentGuess.split("")

    return(
        <div className="row current">
            {letters.map((letter, index) => (
                <div key={index}
                className="filled">
                   { letter.key }
                   </div>
            ))}
            {[...Array(5-letters.length)].map((item, index) => (
            <div key={index}></div>
           ) )}
        </div>

    )
}

    if (gues) {
        return (
            <div className="row past">
                {gues.map((letter, index) => {
                    <div key={index} className={letter.color}>
                    {letter.key}</div>
                })}
                </div>

        )
    }

    return(

        <div className="row">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div> 
            </div>
    )

}
export default Row;