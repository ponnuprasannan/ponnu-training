//GET 
// async function main(params) {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await response.json();
//     console.log(data);
    
// }
// main().catch(console.error);

//Post
const newPost = {
    title: 'First Post',
    body: 'Learning Node JS',
    userid: 1,
}

async function main(params) {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
        method: 'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(newPost),
    });
    const data = await response.json();
    console.log(data);

}
main().catch(console.error);