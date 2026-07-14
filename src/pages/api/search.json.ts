export async function GET({params, request}){
    const terms = new URL(request.url).searchParams.get('terms');
    console.log(terms);

    return new Response(JSON.stringify({
        name: 'Tech Blog',
        url: 'http://localhost:4321'
    }))
}