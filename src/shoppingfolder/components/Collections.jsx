import React from 'react'

const Collections = (props) => {
  const{title,image1,image2,image3,image4,image5,image6}=props.gentsFashion
  console.log("Image path =", image1);

  return (
    <div className='collectionSection'>
      <h2>{title}</h2>
      <div className="menImages">
       <img src={`/${image1.replace(/^\//, "")}`} alt={title} />
       <img src={`/${image2.replace(/^\//, "")}`} alt={title} />
       <img src={`/${image3.replace(/^\//, "")}`} alt={title} />
       <img src={`/${image4.replace(/^\//, "")}`} alt={title} />
       <img src={`/${image5.replace(/^\//, "")}`} alt={title} />
       <img src={`/${image6.replace(/^\//, "")}`} alt={title} />
     
      </div>  
    </div>
  )
}

export default Collections