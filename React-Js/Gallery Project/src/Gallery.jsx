import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Galleryf = () => {
    const [userData, setUserData] = useState([])
    const [index, setindex] = useState(1)
    const getData = async () => {
       const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`);
       setUserData(response.data);
    }
    useEffect(function(){
        getData()
    },[index])
let PrintUserData = <h3 className="loading">Loading.........</h3>
if(userData.length>0){
    PrintUserData = userData.map(function(elem){
        return  <div key={elem.id}>
            <a href={elem.url} target='blank'>
                <div>
                    <img src={elem.download_url} alt="" />
                </div>
                </a>
                <h2>{elem.author}</h2>
        </div>
    })
}
  return (
    <div>
        <h1>React Image Gallery – API Integration & Pagination Using Axios </h1>
        <div className='container'>
            {PrintUserData}
        </div>
        <div className='btn-container'>
        <button className='btn' onClick={function(){
           if(index>1){
             setindex(index - 1)
             setUserData([])
           }
        }}>Prev</button>
        Page {index}
        <button className='btn' onClick={function(){
            setindex(index + 1)
            setUserData([])
        }}>Next</button>
        </div>
    </div>
  )
}

export default Galleryf