function TouristPlace({placeName,desc,img,whenToVisit,price,ratings}){
    return(
        <>
        <div className="border border-neutral-400 w-[370px] h-[500px] p-3 rounded-xl">
            <div className="relative">
                <img src={img} className="w-full rounded-xl"/>
                <p className="absolute bottom-0 m-2 bg-purple-400 text-black font-semibold py-1 px-3 rounded-xl text-center">Ratings : {ratings} </p>
            </div>
            <p className="font-bold text-xl text-center mt-2">{placeName}</p>
            <p className="text-lg text-center mt-2">{desc}</p>
            <p className = { price >= 12000 ? "bg-green-200 text-green-900 w-[180px] text-center mt-4 py-2 px-4 font-bold rounded-xl mx-auto" : "bg-red-200 text-red-900 w-[180px] text-center mt-4 py-2 px-4 font-bold rounded-xl mx-auto"}>
                {
                price >= 12000 ? "Place is : Expensive" : "Place is : Cheaper"
                }
                </p>
                <p className = { whenToVisit === "Summer" ? "bg-yellow-200 text-yellow-900 w-[180px] text-center mt-4 py-2 px-4 font-bold rounded-xl mx-auto" : "bg-blue-200 text-blue-900 w-[180px] text-center mt-4 py-2 px-4 font-bold rounded-xl mx-auto"}>
                {
                    whenToVisit === "Winter" ? "Visit in : Winter" : "Visit in Summer"
                }
                </p>
        </div>
        </>
    )
}
export default TouristPlace;