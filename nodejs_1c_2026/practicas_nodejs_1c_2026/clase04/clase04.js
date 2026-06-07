
//************* Mision 1 ***********/


// objeto literal

const auto =
{
          marca: 'heytor',
          modelo: '54',
          año: '1995',
          color: 'azul',

};

// objeto funcional
function Auto(marca, modelo, año, color) {
          this.marca = marca;
          this.modelo = modelo;
          this.año = año;
          this.color = color;
}

const auto1 = new Auto("heytor-2", "54-2", "1995-2", "azul-2");

console.log(auto);
console.log(auto1);

//************* Mision 2 ***********/
const autos = [
    { marca: "Toyota", año: 2020 },
    { marca: "Ford", año: 2015 },
    { marca: "Chevrolet", año: 2022 }
];

// sin destructuring
autos.forEach(auto => {

    if (auto.año > 2018) {
        console.log(auto);
    }

});


// con destructuring
autos.forEach(auto => {

    const { año } = auto;

    if (año > 2018) {
        console.log(auto);
    }

});