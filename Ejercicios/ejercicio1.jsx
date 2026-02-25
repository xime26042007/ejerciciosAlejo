
import { useState,useEffect} from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }
   useEffect(() => {
    console.log("renderizar");
  }); 

  return (
    <div>
      <h1>Controladores</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
//¿Cada cuánto se ejecuta el efecto?
//1 vez al iniciar la app
//1 vez cada que presionas el botón "Incrementar"

//¿Qué cambia cuando agregas un arreglo vacío []?
//Cambia a que solo se ejecuta UNA VEZ al inicio
//Así: useEffect(() => { console.log("Hola"); }, [])
