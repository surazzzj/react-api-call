import React from 'react'

const Card = (props) => {
    return (
        <div>
            <a href={props.elem.url} target='_blank'>
                <div className='h-40 w-44 overflow-hidden rounded'>
                    <img className='h-full w-full object-center' src={props.elem.download_url} alt="" />
                </div>
                <h2 className='text-xl font-medium mt-4'>{props.elem.author}</h2>
            </a>
        </div>
    )
}

export default Card