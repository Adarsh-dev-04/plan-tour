import Options from "./Options";
import '../App.css';

function Tour({ tours, removeTour }) {
    return (
        <div className="flex justify-center items-center flex-col">
            <div className="title border-4 border-dotted-black m-5 p-5">
                <h1 className="heading text-5xl font-bold text-center">Plan your Tour</h1>
            </div>
        <div className="grid grid-cols-3 justify-items-center w-280">
            {
                tours.map((tour)=>{
                    return <Options {...tour} removeTour={removeTour}></Options>
                })
            }
        </div>
        </div>
    );
}

export default Tour;