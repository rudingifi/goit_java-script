//zadacha 1

const animalref = document.querySelectorAll("#animals");

console.log(animalref.length);

const productref = document.querySelectorAll("#products");

console.log(productref.length);

const techref = document.querySelectorAll("#tech")

console.log(techref.length);

//zadacha 2

const ingredients = [
'Картопля',
'Гриби',
'Часник',
'Помідори',
'Зелень',
'Приправи',
];

const ingredientref = document.querySelector("#ingredients");

function createItemsMarkup(array) {
    const item = array.map((idx)=>{
        console.log(idx);
        return `<li><p>${idx}</p></li>`
    }).join("")
    
    console.log(item);
    ingredientref.innerHTML = item
    
}

createItemsMarkup(ingredients)

//zadacha 3

const images = [
{
url:
'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
alt: 'White and Black Long Fur Cat',
},
{
url:
'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
},
{
url:
'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
alt: 'Group of Horses Running',
},
];

const gallery = document.querySelector('#gallery');

const markup = images
  .map(
    ({ url, alt }) => `
      <li class="gallery__item">
        <img class="gallery__img" src="${url}" alt="${alt}" />
      </li>`
  )
  .join('');

gallery.insertAdjacentHTML('beforeend', markup);