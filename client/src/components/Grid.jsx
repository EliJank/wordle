import Row from "./Row";

const Grid = (props) => {

    return(
        <>
        {props.guess.map((gues, index) => {
        
if (props.turn === index) {
return <Row key={index} 
        currentGuess={props.currentGuess}
        />
        }
        return <Row key={index} 
        gues={gues}
        />
        }
        )}
        </>
    )

}
export default Grid;