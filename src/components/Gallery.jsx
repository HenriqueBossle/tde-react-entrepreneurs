import Profile from "./Profile"


function Gallery({title}){
    const data = [{srcImg: "https://forbes.com.br/wp-content/uploads/2023/07/Bernard-Arnault-1-1000x1000.jpg" ,name: "Bernard Arnault", networth: "$148.1B", companies: "LVMH", country: "France"},
                {srcImg:"https://imageio.forbes.com/specials-images/imageserve/62d599ede3ff49f348f9b9b4/0x0.jpg?format=jpg&crop=821,821,x155,y340,safe&height=416&width=416&fit=bounds", name: "Bill Gates", networth: "$103.8B", companies: "Microsoft", country: "United States"},

        {srcImg:"https://assetd.kompas.id/MwO6Y15cbeU4pPqa2ngUhIFaH80=/480x480/smart/filters:format(webp):quality(80)/https://asset.kgnewsroom.com/photo/pre/2023/12/06/df4f2b7a-d2d4-4c93-b67c-b567b4183f3b_jpeg.jpg", name: "Tadashi Yanai", networth: "$61.3B", companies: "Uniqlo, Fast Retailing", country: "Japan"}
    ]

    return (
        <>
            <h1>{title}</h1>
            {data.map((item) => <Profile dataProfile={item}/>)}
        </>
    )
}

export default Gallery