const Card =(props)=>{
    console.log(props)
    return (
        <div>
          <a href={props.elem.url} target='_blank'>
            <div className='bg-white h-40 w-44'>
              <img className=' h-full object-cover' src={props.elem.download_url}alt="" />
            </div>
            <h3 className='font-bold text-lg'>{props.elem.author}</h3>
          </a>
        </div>
    )
}
export default Card