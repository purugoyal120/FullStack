export default function test() {
    let title = "title", title2= "title2", para="paragraph";
    let img= "";
    let imgalt="image";
    return (
        <>
        <h1 style = {{backgroundColor: "red", color: "white"}}>{title}</h1>
        <h2>{title2}</h2>
        <p>{para}</p>
        <img src={img} alt={imgalt}/>

        </>
    )
}   