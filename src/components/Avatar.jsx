function Avatar({srcImg, sizeImg, radiusSize}){
    return ( <img src={srcImg}
    width={sizeImg}
    height={sizeImg}
    style={{borderRaddius: radiusSize}}/>
    )
}

export default Avatar