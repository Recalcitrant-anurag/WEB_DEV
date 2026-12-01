const posts=[
    {title:'Post One', body: 'This is post one'},
    {title: 'Post Two', body: 'This is post two'}
];
function getPosts(){
    setTimeout(()=>{
        let output='';
        posts.forEach((post,index)=>{
            output+=`<li>${post.title}</li>`;
        });
        document.body.innerHTML=output;
    },1000);
    // after 1 second it will make the post title appear in the browser
}
function createPost(post){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            posts.push(post);
            const error=false;
            if(!error){
                resolve();
            }else{
                reject('Error: Something went wrong')
            }
        },2000);
    })
}
// createPost({title:'Post Three', body: 'This is post three'}).then(getPosts).catch(err=>console.log(err));


// async keyword: Putting async in front of function init() tells JavaScript that this function will handle asynchronous operations and will always return a Promise.
// Async/await
async function init(){
    // await createPost(...): The await keyword pauses the execution inside the init() function until createPost finishes its 2-second timer and resolves. (Meanwhile, the rest of the browser doesn't freeze—only init() waits).
    try{
        await createPost({title:'Post Three', body: 'This is post three'});
        getPosts();
    }catch(err){
        console.log(err);
    }
}
init();



// Async/Await/ fetch
async function fetchUsers(){
    const res= await fetch('https://jsonplaceholder.typicode.com/users');
    const data=await res.json();

    console.log(data);
}
fetchUsers();

//Promise.all takes an array of multiple asynchronous tasks, runs them in parallel (at the exact same time), and waits until all of them finish before giving you the results in a single array.
const promise1=Promise.resolve('Hello World');
const promise2=10;
const promise3=new Promise((resolve,reject)=>setTimeout(resolve,2000,'Goodbye'));
const promise4=fetch('https://jsonplaceholder.typicode.com/users').then(res=>res.json());

Promise.all([promise1,promise2,promise3,promise4]).then(values=>console.log(values));