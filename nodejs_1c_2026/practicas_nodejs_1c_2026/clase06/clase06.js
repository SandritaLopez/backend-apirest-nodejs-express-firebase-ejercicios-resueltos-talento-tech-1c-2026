
// Mision 1

const promesa = fetch('https://rickandmortyapi.com/api/character')

          .then(response => response.json())
          .then(data => {
                    const primerosCinco = data.results.slice(0, 5);
                    console.log(primerosCinco);
          })
          .catch(error => console.log('Hubo un error:', error))
          .finally(() => console.log('Mision 1: Petición finalizada'));

console.log(promesa)


// Mision 2
async function obtenerPersonajes() {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    const data = await response.json();
    const primerosCinco = data.results.slice(0, 5);
    console.log(primerosCinco);
  } catch(error) {
    console.log('Hubo un error:', error);
  } finally {
    console.log('Mision 2: Petición finalizada');
  }
}

obtenerPersonajes();