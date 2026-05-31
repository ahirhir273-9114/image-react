import { useState } from 'react';
import './Image.css';

function Image(){
    const [im,setim] = useState (0)
    const a = ["https://i.pinimg.com/1200x/b9/30/53/b93053bbf25695287d0d34b608efd594.jpg",
         "https://i.pinimg.com/1200x/fd/f2/47/fdf247327e5e0cbc69cd6cf653847603.jpg",
          "https://i.pinimg.com/1200x/af/7c/52/af7c52a64607f9ed0b1b58a4f4b370d3.jpg", 
          "https://i.pinimg.com/1200x/50/ab/70/50ab7077dc8aa2ddaef8d629e6982a5f.jpg ",
           "https://i.pinimg.com/1200x/36/72/b5/3672b54260464f2aa7fa940a48d5ee61.jpg"]


    function chg(){
       if(im < 4)
        setim(im + 1)
    }

    function ch(){
       if(im > 0)
        setim(im - 1)
    }
    
    return(
        <div className='Image'>
            <div className='bu1'>
                <button onClick={ch}>Back</button>
            </div>
            <div className='ima'>
                <img src={a[im]} alt=''></img>
            </div>
            <div className='bu2'>
                <button onClick={chg}>Next</button>
            </div>
        </div>
    );
}

export default Image;