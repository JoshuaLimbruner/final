const wrapper=document.getElementById('wrapper')
const view=document.getElementById('view')
const popUp=document.getElementById('pop')

async function getMovies(){
    const response=await fetch('./movies.json')
    const data=await response.json()
    return await data.movies}

function getGenres(movieData){
    const genres=[]
    let index=0
    while(index<movieData.length){
        if(!genres.includes(movieData[index].genre)){genres.push(movieData[index].genre)}
        index++}
    return genres}

const movieData=await getMovies()
const genres=getGenres(movieData)

function genreRow(genres,movieData){
    genres.forEach(genre => {
        const ele=document.createElement('div')
        const rowTitle=document.createElement('p')
        rowTitle.innerHTML=genre
        ele.appendChild(rowTitle)
        movieData.forEach(movie=>{
            if(movie.genre==genre){
                const movImage=document.createElement('img')
                movImage.src=movie.poster
                movImage.style.display='inline-block'
                movImage.addEventListener('click', function(){
                    popUp.style.display="flex"
                    view.innerHTML=""
                    const image=document.createElement('img')
                    image.src=movie.poster
                    image.style.height="60%"
                    image.style.width="60%"
                    const title=document.createElement("h1")
                    title.innerHTML=movie.title
                    view.appendChild(image)
                    view.appendChild(title)
                    const info=document.createElement('p')
                    info.innerHTML=movie.genre+"<br>"+movie.year+"<br>"+movie.description+"<br>Cast: "+movie.cast[0]+", "+movie.cast[1]
                    view.appendChild(info)
                })
                ele.appendChild(movImage)
            }
        })
        wrapper.appendChild(ele)
    })
}

function popUpPopUp(idx){
    if(idx>-1){
        popUp.style.display="flex"
        view.innerHTML=""
        const image=document.createElement('img')
        image.src=list[idx].src
        const cap=document.createElement("p")
        cap.innerHTML=list[idx].caption
        view.appendChild(image)
        view.appendChild(cap)}}

popUp.addEventListener("click",(event)=>{
  if(event.target.id==="exit"||event.target.id==="pop"){popUp.style.display="none"}})

document.getElementById("wrapper").addEventListener("click",(event)=>{popUpPopUp(movieData.indexOf(event.target))})
genreRow(genres,movieData)