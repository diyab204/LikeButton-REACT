import { useState } from "react"; //1
export default function LikeButton() {
    let [isLiked , setIsLiked] = useState(false); //2
    let toggleLike = () => {
        setIsLiked(!isLiked ); 

   

    };
  
    return (
        <div>
            <p onClick={toggleLike}>
                {isLiked ? (<i className="fa-regular fa-heart"></i> )
                 : ( <i className="fa-regular fa-heart"></i>)}
               
            </p>
        </div>
    );
}