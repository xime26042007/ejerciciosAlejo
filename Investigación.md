# &nbsp;                     **Investigación**





####  **Conceptos Fundamentales**



###### &nbsp;1. ¿Qué es un Hook en React?



-Un hooks es básicamente como decirle a react necesito guardar datos haz algo cuando esto cambie, sin necesidad de usar las clases complicadas de antes.



###### 2\. ¿Qué es un efecto secundario (side effect)?



-Un efecto segundario es lo que puede pasar después de :

Ejemplo cuando le pido datos a una API en internet eso seria un efecto segundario. También cuando activa un reloj o un temporizador que corre solo entre otros



###### 3\. ¿Para qué sirve el hook useEffect?



-useEffect es como un ayudante que se encarga de ejecutar efectos secundarios. Le digo cuando pase X cosa, haz esta otra.





###### 4\. Diferencia entre los tres tipos:



* useEffect(() => {}) ejecuta siempre cuando el componente se crea y cada vez que algo cambia y se vuelve a renderizar.No tiene arreglo de dependencias.
* useEffect(() => {}\[]) solo se ejecuta una vez, cuando el componente aparece por primera vez en pantalla.
* Después de eso, no vuelve a ejecutarse.Tiene los corchetes vacíos.
* useEffect(() => {}Se ejecuta la primera vez y luego solo cuando esa dependencia cambia.
* Si esa variable no cambia, el efecto no se vuelve a ejecutar.





* Sin corchetes → se ejecuta siempre.
* Con corchetes vacíos → solo una vez.
* Con una dependencia → solo cuando esa variable cambia.





#### **Ciclo de Vida**



###### ¿Qué significa que un componente se monte, actualice o desmonte?



* Montarse: Es como nacer. El componente aparece por primera vez en pantalla.
* Actualizarse :Es como  cambiar. Algo en el componente cambia un número, un texto y se tiene que volver a dibujar.
* Desmontarse: Es como irse. El componente desaparece de la pantalla por ejemplo, cuando cierras una ventana.





#### **Función de Limpieza**



###### 1\. ¿Qué es la función de limpieza?



Es como cuando terminas de jugar y guardas tus juguetes. Si en tu useEffect empezaste algo que sigue funcionando como un reloj, la limpieza es la forma de decir detente.





###### 2\. ¿Cuándo se ejecuta?



Antes de que el componente desaparezca, o justo antes de que el efecto se vuelva a ejecutar.



###### 3\. ¿Por qué es importante con setInterval?



setInterval, setTimeout y las suscripciones siguen funcionando aunque el componente ya no esté en pantalla.

Si no los detenemos, pueden: Seguir ejecutándose sin necesidad, Causar errores, Hacer que la app se vuelva lenta.

En useEffect usamos una función de limpieza, para detener todo.











