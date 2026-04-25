import Avatar from "./Avatar";

function Profile({dataProfile}){
    return (
        <div style={
            {
                border: "1px solid gray",
                borderRadius: "20px",
                margin: "10px",
                padding: "10px"
            }
        }>

            <h1>{dataProfile.name}</h1>
            <Avatar srcImg={dataProfile.srcImg} sizeImg={160} radiusSize={100}/>

            <ul style={{padding: "20px"}}>
                <li>Companies: <strong>{dataProfile.companies}</strong></li>
                <li>Net Worth: <strong>{dataProfile.networth}</strong></li>
                <li>Country: <strong>{dataProfile.country}</strong></li>
            </ul>
        </div>
    )
}

export default Profile