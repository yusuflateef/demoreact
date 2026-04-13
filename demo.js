
let movie = {
   title: 'Inception',
   director: 'Christopher Nolan',
   releaseYear: 2010,
   genre: 'Science Fiction'
};


let container = document.getElementById('container');


function reactDemo({movie}){
   let{title, director, releaseYear, genre} = movie;

   return  `
   <div class="react-demo">
      <h1>${title}</h1>
      <p>Directed by: ${director}</p>
      <p>Release Year: ${releaseYear}</p>
      <p>Genre: ${genre}</p>
   </div>
   `
}

let demoComponent = document.createElement('div');
demoComponent.innerHTML = reactDemo({movie});
container.appendChild(demoComponent);

console.log(`This is a demo of Smart JS framework ${reactDemo({movie})}`);