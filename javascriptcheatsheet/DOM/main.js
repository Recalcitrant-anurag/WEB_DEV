//Selector-->single element
console.log(document.getElementById('my-form'));
console.log(document.querySelector('h1'));
console.log(document.querySelector('#my-form'));
console.log(document.querySelector('.container'));
// Selector--->multiple element
console.log(document.querySelectorAll('.item'));
// console.log(document.getElementsByClassName('item'));// we don't use this as we can't use the array methods on this. we would have to manually make this an array. we use query selector because it can take class, id, tag name, etc
// console.log(document.getElementsByTagName('li'));//again not used, just use queryselector for everything

const items=document.querySelectorAll('.item');
items.forEach((item)=>console.log(item));

const ul=document.querySelector('.items');
// ul.remove();// removes the ul element
ul.lastElementChild.remove()// removes the last element
ul.firstElementChild.textContent='Hello';
ul.children[1].innerText='Brad';
ul.lastElementChild.innerHTML='<h1>JS DOM</h1>';


const btn=document.querySelector('.btn');
btn.style.background='red';


// events are click, mouseover(hover), mouseout and others. look in mdn
// btn.addEventListener('click',(e)=>{
//     e.preventDefault();// this prevents the default behaviour of the click button to submit the form
//     console.log(e);
//     console.log(e.target);// this gives the actual element and we can use the event(e).target to get anything from the actual input html 
//     console.log(e.target.className);
//     console.log(e.target.type);
//     console.log(e.target.value);
// });
// btn.addEventListener('click',(e)=>{
//     e.preventDefault();
//     document.querySelector('#my-form').style.background='#ccc';// we get the form and then whenever we click on the submit button the background of the form changes.
//     document.querySelector('body').classList.add('bg-dark');// we add a class to the body 'bg-dark' in the event of a click on the submit button. bg-dark has been defined in the css
//     ul.lastElementChild.innerHTML='<h1>Event did this</h1>'
// });

const myForm=document.querySelector('#my-form');
const nameInput=document.querySelector('#name');
const emailInput=document.querySelector('#email');
const msg=document.querySelector('.msg');// an empty div after Add User
const userList=document.querySelector('#users');

myForm.addEventListener('submit',onSubmit);
function onSubmit(e){
    e.preventDefault();
    if(nameInput.value === '' || emailInput.value === ''){
        // alert('Please enter all fields');// avoid using this. it looks ugly
        msg.classList.add('error');
        msg.innerHTML='Please enter all fields';

        setTimeout(()=>msg.remove(), 3000);// this will remove the msg div after 3 seconds
        // this completely deletes the msg div from the DOM
    }else{
        const li=document.createElement('li');
        li.appendChild(document.createTextNode(`${nameInput.value} : ${emailInput.value}`));// this creates the string first which is then appended inside the li which is still floating in the javascript memory
        
        userList.appendChild(li);// this appends the li element in the ul which makes it appear on our screen

        //clear fields
        nameInput.value= '';
        emailInput.value= '';
    }
}




