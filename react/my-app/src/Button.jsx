function MyComponent({btnText,btntype}){
   
    return (
        <>
        <button
          type={btntype}>
            {btnText}
        </button>
        </>
    );
}
export default MyComponent;