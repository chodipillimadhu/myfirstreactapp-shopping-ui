import React from 'react'

const WomanCollections = (props) => {
    const { title, image1, image2, image3, image4, image5, image6} = props.ladiesFashion
    
    return (
        <div className='womancollectionSection'>
            <h2>{title}</h2>
                <div className="bannerbox">

        <img src="/assets/LadiesBanner.gif" alt="banner" />
      </div>
            <div className="womanImages">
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

export default WomanCollections