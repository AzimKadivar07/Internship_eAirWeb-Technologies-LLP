import React from 'react'
import { Bookmark } from 'lucide-react'

const Jobs = (props) => {
    return (
        <div className='card-Container'>
        <div className='parent'>
            <div className="top">
                <img src={props.img} />
                <button>Save <span className="top-Bookmark"> <Bookmark /></span></button>
            </div>
            <div className="center">
                <div className="row"><span>{props.company}</span><span className="posted">{props.posted}</span></div>
                <div><h3>{props.role}</h3></div>
              <div className="row">
  <span className="tag-fulltime">{props.type}</span>
  <span className="tag-remote">{props.mode}</span>
</div>
        </div>
        <div className="divider"><hr /></div>
        <div className="bottom">
            <div className='block1'><h3>{props.salary}</h3> <span><button className='btn'>Apply Now</button></span></div>
            <div className='block2'>{props.location}</div>
        </div>
        </div>
        </div>
        
        
    )
}
export default Jobs