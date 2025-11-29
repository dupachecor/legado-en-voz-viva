import { useState } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Button from '../components/Button'
import { useForm } from '../hooks/useForm'
import { useCart } from '../context/CartContext'
import { sendNotificationEmail } from '../utils/emailService'
import './Repositorio.css'

const Repositorio = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [userRating, setUserRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [materialRatings, setMaterialRatings] = useState(() => {
    const saved = localStorage.getItem('material-ratings')
    return saved ? JSON.parse(saved) : {}
  })
  const { showNotification } = useCart()

  const categories = [
    { id: 'todos', label: 'Todos', icon: '📂' },
    { id: 'cultivos', label: 'Cultivos', icon: '🌱' },
    { id: 'compostaje', label: 'Compostaje', icon: '♻️' },
    { id: 'plagas', label: 'Plagas', icon: '🐛' },
    { id: 'riego', label: 'Riego', icon: '💧' },
    { id: 'herramientas', label: 'Herramientas', icon: '🔧' },
  ]

  const materials = [
    {
      id: 1,
      category: 'cultivos',
      type: 'video',
      title: 'Siembra de Cilantro Orgánico según Don Isaías',
      teacher: 'Don Isaías Delgadillo, La Vega (Cundinamarca)',
      duration: '10 min',
      description: 'Técnicas tradicionales para sembrar cilantro orgánico en pequeñas camas de invernadero: preparación del suelo, profundidad adecuada de las camas, riego diario, uso de abonos caseros y sulfocalcio para controlar plagas y renovar el cultivo.',
      tags: ['Cilantro', 'Huerta orgánica', 'Manejo de plagas'],
      level: 'Principiante',
      videoUrl: 'https://www.youtube.com/embed/3rudz9CjHCA',
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 2,
      category: 'cultivos',
      type: 'video',
      title: 'Siembra y Manejo de Papa en Boyacá',
      teacher: 'Alva Lucía González y José Otoniel Betancur, Ventaquemada (Boyacá)',
      duration: '24 min',
      description: 'Recorrido completo por el cultivo de papa en clima frío: desde el análisis de suelos y la preparación del terreno, hasta la siembra, control de plagas y enfermedades, deshierbas, formación del surco, maduración y cosecha.',
      tags: ['Papa', 'Manejo del cultivo', 'Plagas y Enfermedades'],
      level: 'Principiante',
      videoUrl: 'https://www.youtube.com/embed/lUBflgF4vSE',
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 3,
      category: 'compostaje',
      type: 'video',
      title: 'Compostaje Casero para la Huerta en Casa',
      teacher: 'Gabriel Toledo',
      duration: '5 min',
      description: 'Guía práctica para transformar los residuos orgánicos de la cocina (cáscaras, restos de tinto, hojas secas) en compost casero usando una canastilla en la terraza. Paso a paso de las capas de tierra y desechos, cómo mantener la mezcla húmeda y cubierta.',
      tags: ['Compostaje', 'Huerta urbana', 'Residuos orgánicos'],
      level: 'Principiante',
      videoUrl: 'https://www.youtube.com/embed/6j8oHR4qzhM',
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 4,
      category: 'cultivos',
      type: 'video',
      title: 'Siembra de Lechuga en Huerta Casera',
      teacher: 'Canal Educación con sabor y amor a mi tierra',
      duration: '8 min',
      description: 'Paso a paso para cultivar lechuga en casa: desde la preparación del sustrato (mezcla de tierra, abono y composta) y el uso de semilleros, hasta la germinación, el trasplante a vasitos, la siembra definitiva en macetas o bancales y el manejo del cultivo.',
      tags: ['Lechuga', 'Semillero', 'Trasplante', 'Plagas y cuidados'],
      level: 'Principiante',
      videoUrl: 'https://www.youtube.com/embed/PkzKTox_EcA',
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 5,
      category: 'compostaje',
      type: 'guia',
      title: 'Compostaje Casero - Método de Doña Rosa',
      teacher: 'Rosa García, 68 años',
      duration: '8 min lectura',
      description: 'Guía completa para hacer compost en casa utilizando residuos orgánicos, explicado paso a paso por Doña Rosa.',
      tags: ['Compost', 'Reciclaje', 'Abono'],
      level: 'Principiante',
      content: `# Compostaje Casero – Método de Doña Rosa

**Lectura sencilla · 8 minutos**

Hola, mi nombre es Rosa García y hoy quiero enseñarte cómo hago yo el compost aquí en mi casa. Es una forma muy fácil de aprovechar las cáscaras y los restos de la cocina para convertirlos en un abono buenísimo para las plantas. No necesitas nada complicado, solo un poquito de paciencia y constancia.

---

## 1. ¿Para qué sirve el compost?

El compost es simplemente tierra buena hecha a partir de los residuos que normalmente botamos: cáscaras, hojas, restos de comida.

A mí me gusta hacerlo porque:

- Ayuda a que las plantas crezcan más bonitas.
- Se aprovecha lo que normalmente terminaría en la basura.
- Es más barato que comprar tierra abonada.

---

## 2. Lo que necesitas

Nada del otro mundo:

- Un balde, una canastilla o cualquier recipiente donde quieras hacerlo.
- Restos de cocina: cáscaras de plátano, de papa, de fruta, conchitas de huevo.
- Hojas secas o papel sin tinta (para ayudar a que no huela feo).
- Un poquito de tierra.
- Agua.
- Algo para cubrirlo: una tapa o un plástico.

---

## 3. Preparando el recipiente

Busca un balde o una canastilla.

Si es cerrado, ábrele agujeritos con un cuchillo o un destornillador. Eso es para que respire y no se vaya a pudrir.

Si tienes hojas secas, ponlas en el fondo.
Esto ayuda a que no se quede el agua acumulada.

---

## 4. Empezando el compost

Ahora sí, vamos a empezar a "armarlo":

1. Pon una capa de tierra en el fondo.
2. Encima, agrega las cáscaras y restos de cocina.
3. Tápalos con un poco más de tierra.
4. Si tienes hojas secas, pon unas poquitas arriba.

**La regla es:** lo húmedo abajo, lo seco arriba.
Así no se forman malos olores.

---

## 5. Mantenerlo húmedo

No es dejarlo empapado, pero tampoco que quede seco.

Yo lo mojo con una jarra cada vez que veo que se está secando.

Debe quedar como una esponja escurrida.

---

## 6. Cubrirlo

Ponle una tapa o un plástico.

Esto ayuda a que se mantenga la humedad y a que la descomposición sea más rápida.

---

## 7. ¿Cada cuánto lo reviso?

Yo lo reviso una vez por semana nada más.

- Lo revuelvo un poquito con un palo.
- Si está muy mojado, le echo hojas secas o papel.
- Si está seco, le echo un chorrito de agua.

Es como cuidarlo con cariño.

---

## 8. ¿Cuánto se demora?

Entre 1 y 2 meses, dependiendo del clima.

Cuando está listo, huele a tierra mojada, se ve negrito y ya no se distinguen las cáscaras.

Ahí sí ya lo puedes usar.

---

## 9. ¿Cómo usarlo?

Muy sencillo:

- Si tienes materas, mezcla un poquito con la tierra.
- Si tienes huerta, espárcelo alrededor de las plantas.

El compost ayuda a que la tierra quede suelta y a que las plantas estén más verdes y fuertes.

---

## 10. Consejos de Doña Rosa

✓ Si huele fuerte, es porque le falta hojas secas o aire.

✓ Si salen mosquitas, tapa mejor los restos con tierra.

✓ No pongas carne ni comida muy grasosa.

✓ Empieza con un recipiente pequeño para cogerle el ritmo.

---

Y listo, mi amor.

Ese es mi método casero para hacer compost. Fácil, económico y muy útil. Espero que te animes a hacerlo en tu casa. Si uno aprende a aprovechar lo que tiene, todo rinde más 🌱💚`,
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 6,
      category: 'cultivos',
      type: 'guia',
      title: 'Siembra de Cebolla Larga en Casa - Método de Doña Rosa',
      teacher: 'Rosa García, 68 años',
      duration: '7 min lectura',
      description: 'Explicación sencilla y casera para sembrar cebolla larga en casa, desde la preparación del recipiente hasta los cuidados básicos para mantenerla siempre tierna y lista para la cocina.',
      tags: ['Cebolla larga', 'Huerta casera', 'Cultivos fáciles'],
      level: 'Principiante',
      content: `# Siembra de Cebolla Larga en Casa – Método de Doña Rosa

**Lectura sencilla · 7 minutos**

Hoy quiero contarte cómo siembro yo la cebolla larga en la casa, porque es de las plantas más agradecidas que hay: crece rápido, casi no exige nada, y uno siempre tiene a mano para el arroz, la sopa o cualquier guiso.

---

## 1. Preparando el recipiente

Lo primero que hago es buscar un recipiente profundo. No importa si es una matera bonita, una caja plástica de las de verduras, o hasta un balde reciclado de pintura. Lo importante es que tenga profundidad, porque la cebolla necesita espacio para sus raíces.

**Paso importante:** Si el recipiente no tiene huequitos en el fondo, hay que hacérselos con un clavo caliente o un destornillador. Esto es para que el agua escurra y no se pudra la planta.

Lo lleno con tierra suelta; puede ser tierra del jardín mezclada con un poco de compost si tienes. Si no tienes compost, no importa, con tierra normal también funciona. Lo que busco es que quede esponjosa, no apretada.

---

## 2. Consiguiendo las cebollas para sembrar

A mí me gusta comprar la cebolla larga ya con su raíz en la plaza o en el supermercado. Es más fácil que empezar desde semilla. Cuando llego a la casa, le corto solo la parte verde que voy a usar para cocinar y dejo la base blanca con raíces.

**Esa es la que vamos a sembrar.**

Si tienes varias cebollas, puedes usar todas las bases. Entre más pongas, más vas a tener para cosechar después. No votes nada, todo se aprovecha.

---

## 3. Sembrando las cebollas

Hago un hueco pequeño en la tierra con el dedo, como de unos 3 o 4 centímetros de profundidad. Pongo la cebolla allí, con las raíces hacia abajo y la parte cortada hacia arriba, y la cubro apenas con tierra, sin enterrarla demasiado.

**El secreto está en no taparla mucho.** Debe quedar la mitad de la base blanca por fuera.

Si tienes varias, puedes sembrarlas juntas dejando un espacio pequeño entre cada una, más o menos la distancia de dos dedos. Así aprovechas mejor el espacio y se acompañan entre ellas.

---

## 4. El primer riego

Después de sembrarlas, las riego suavemente con una regadera o con un vaso, despacio para que la tierra se acomode alrededor de las raíces. No las inundo, solo las dejo bien hidratadas.

En los primeros días es importante mantener la tierra húmeda, pero no encharcada. La cebolla necesita agua para empezar a echar raíces nuevas.

---

## 5. Ubicación y luz

La cebolla larga es una planta que necesita luz, así que la coloco donde reciba sol por lo menos unas 4 o 5 horas al día. Puede ser en una ventana, en el balcón o en el patio. Si no tienes mucho sol, igual crece, pero más lentito.

A mí me gusta tenerla cerca de la cocina para estar pendiente y para coger cuando necesito. Es muy cómodo.

---

## 6. Crecimiento y cuidados

En pocos días vas a ver cómo empieza a brotar de nuevo. Primero unos hilos delgaditos de color verde clarito, y luego ya las hojas completas. Es bonito ver cómo se recupera la planta.

**Riego:** Cada dos o tres días reviso la tierra. Si está seca, la riego; si todavía está húmeda, la dejo tranquila. La cebolla no es exigente con el agua, pero tampoco le gusta estar seca mucho tiempo.

**Abono:** De vez en cuando le echo un poquito de compost alrededor, o agua de cáscara de huevo que guardo en una botella. Eso le da fuerza.

---

## 7. Cosechando sin matar la planta

Aquí viene lo bueno: cada vez que necesito cebolla para cocinar, corto solo la parte de arriba con unas tijeras limpias, dejando unos 3 o 4 centímetros desde la base. La planta sigue viva y vuelve a brotar.

**Esa cebolla puede durar meses dando y dando.**

Yo tengo unas que llevan más de medio año en la misma matera, y siguen produciendo como el primer día. Es como tener un mercadito en la casa.

---

## 8. Consejos de Doña Rosa

✓ Si ves que las hojas se ponen amarillas, puede ser falta de agua o exceso. Revisa la tierra.

✓ A veces salen unas flores en forma de bolita; yo las quito para que la planta no gaste energía en eso.

✓ Puedes sembrar cebolla larga en el mismo recipiente con cilantro o perejil. Se llevan bien.

✓ Si se te acaba una planta, vuelve a sembrar otra base. Así nunca te quedas sin.

---

**Y listo.**

Yo siempre digo que la cebolla larga es como una amiga fiel: si la cuidas poquito, te acompaña mucho tiempo en la cocina. Anímate a probar, verás que es facilísimo 🌱💚`,
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 7,
      category: 'riego',
      type: 'guia',
      title: 'Cada Cuánto Regar los Cultivos de la Huerta - Consejos de Doña Rosa',
      teacher: 'Rosa García, 68 años',
      duration: '6 min lectura',
      description: 'Explicación clara y cotidiana sobre la frecuencia de riego de los cultivos más comunes de una huerta casera, basada en la experiencia práctica de Doña Rosa.',
      tags: ['Riego', 'Cuidados', 'Frecuencia'],
      level: 'Principiante',
      content: `# Cada Cuánto Regar los Cultivos de la Huerta – Consejos de Doña Rosa

**Lectura práctica · 6 minutos**

Voy a contarte cómo manejo yo el riego de mis plantas, porque cada cultivo tiene su ritmo y, así como uno no le da de comer igual a un niño que a un adulto, las plantas tampoco piden lo mismo.

---

## 1. La regla de oro: observar la tierra

Lo primero que yo miro no es el reloj, sino la tierra. Antes de regar, siempre hago esto:

- Toco la tierra por encima con la mano.
- Si está seca, hundo un dedo como dos centímetros.
- Si se siente reseca por dentro, ya es hora de regar.
- Si todavía está húmeda, la dejo quieta.

**Muchas plantas se mueren más por exceso de agua que por falta.** El encharcamiento pudre las raíces y ahí ya no hay nada que hacer. Por eso, siempre es mejor quedarse corto que pasarse.

---

## 2. Lechuga: la sedientita

La lechuga es una planta que agradece el agua frecuente. Como tiene las hojas suaves y carnosas, se deshidrata rápido, sobre todo si hace calor.

**Mi rutina:** La riego un día sí y un día no, siempre suave para no maltratarla ni tumbarle las hojas. En época de verano o de mucho sol, puede que toque hasta todos los días.

Si ves que la lechuga se pone lacia, como triste, es porque tiene sed. Pero ojo: si las hojas se ponen amarillas y blandas, puede ser exceso de agua.

---

## 3. Cebolla larga: aguantadora

La cebolla larga aguanta un poco más que la lechuga. No es tan exigente. Por lo general la riego cada tres días, aunque si hace mucho sol lo hago antes.

**Señal de sed:** Si ves que las hojas se empiezan a doblar o a ponerse grisáceas, necesita agua.

Lo bueno de la cebolla es que avisa a tiempo. No se muere de un día para otro. Si la descuidas un poquito, la riegas y se recupera solita.

---

## 4. Cilantro: constante pero sin exceso

El cilantro necesita humedad constante, así que lo reviso casi a diario. Pero cuidando que no quede encharcado, porque se pudre fácilmente y se pone amarillo.

**Mi método:** Lo riego día de por medio, o todos los días si la tierra está muy seca. La clave es regar poquito pero seguido.

Si el cilantro empieza a tirar flor muy rápido (esas sombrillitas blancas), puede ser por estrés de agua. Hay que mantenerlo contento con riego regular.

---

## 5. Aromáticas: cada una es diferente

Las plantas aromáticas tienen sus mañas. No todas piden igual:

**Romero:** Es seco, casi no quiere agua. Lo riego cada 5 o 6 días. Si le das mucha agua, se pudre. Prefiere estar seco que mojado.

**Tomillo:** Parecido al romero. Poco riego. Le gusta la tierra suelta y seca.

**Hierbabuena:** Esta sí pide bastante. La riego cada dos días, a veces a diario si hace mucho calor. Le encanta la humedad.

**Albahaca:** Necesita agua frecuente, cada dos o tres días. Si se seca mucho, las hojas se ponen duras y amargas.

**Orégano:** Intermedio. Cada tres o cuatro días está bien.

---

## 6. Tomates y pimentones: regulares

Estas plantas frutales necesitan un riego constante pero sin exagerar. Yo las riego cada dos días, más o menos. Cuando están floreciendo o dando frutos, aumento un poquito la frecuencia.

**Tip importante:** Evita mojar las hojas. El agua en las hojas puede causar hongos. Siempre riego directo a la tierra, alrededor del tallo.

---

## 7. ¿Cómo saber si me pasé o me faltó?

A veces la gente se complica mucho con esto del riego, pero al final es sencillo: **toca observar.**

**Si faltó agua:**
- Las hojas se doblan o se marchitan.
- La tierra está agrietada o polvosa.
- La planta se ve triste, decaída.

**Si sobró agua:**
- Las hojas se ponen amarillas.
- Aparecen hongos o mosquitas.
- La tierra huele raro, a podrido.
- El tallo se pone blando cerca de la base.

---

## 8. Consejos finales de Doña Rosa

✓ Mejor regar temprano en la mañana o al atardecer. Al mediodía el sol evapora el agua muy rápido.

✓ Si vas a salir de viaje, riega bien antes y pide a alguien que revise cada dos días.

✓ Usa una regadera o una botella con huequitos. El chorro directo de manguera puede dañar las raíces.

✓ Si tienes dudas, mejor espera un día más. Es más fácil recuperar una planta seca que una ahogada.

---

**Con el tiempo uno les agarra el ritmo.**

Yo siempre digo que la huerta habla, solo hay que aprender a escucharla. Empieza observando y pronto vas a saber qué necesita cada planta sin tener que pensar mucho 🌱💧`,
      ratings: { count: 0, total: 0, average: 0 }
    },
    {
      id: 8,
      category: 'cultivos',
      type: 'guia',
      title: 'Siembra de Cilantro en Huerta Casera - Método de Don Isaías',
      teacher: 'Isaías Delgadillo, 73 años',
      duration: '7 min lectura',
      description: 'Instrucciones prácticas para sembrar cilantro de forma sencilla en casa, explicadas con la experiencia y tradición del agricultor Don Isaías.',
      tags: ['Cilantro', 'Siembra', 'Aromáticas'],
      level: 'Principiante',
      content: `# Siembra de Cilantro en Huerta Casera – Método de Don Isaías

**Lectura tradicional · 7 minutos**

Voy a explicarte cómo siembro yo el cilantro, que es de esas plantas que uno quiere tener siempre a la mano porque le da sabor a todo. Llevo más de 50 años sembrando cilantro, y aunque parece sencillo, tiene sus truquitos.

---

## 1. Preparando el recipiente

Lo primero es preparar un recipiente no muy profundo. El cilantro no exige tanta tierra como otras plantas; con unos 15 o 20 centímetros de profundidad basta.

Puede ser una jardinera, una matera ancha, o hasta una caja de madera forrada con plástico. Lo importante es que sea ancho para que las plantas tengan espacio y no se amontonen.

**La tierra:** A mí me gusta aflojar bien la tierra y mezclarle un poco de abono casero para que quede suave y nutritiva. Si la tierra está muy dura, el cilantro no crece bien. Debe quedar esponjosa, que respire.

---

## 2. Las semillas de cilantro

Las semillas de cilantro son unas bolitas duritas, de color café clarito. Cada bolita en realidad trae dos semillas adentro.

**Truco de Don Isaías:** Si quieres que broten más rápido, puedes aplastarlas un poco con los dedos o con la base de un vaso, solo para romper la cáscara. No es necesario, pero ayuda bastante.

También puedes remojarlas en agua tibia por una noche antes de sembrar. Eso acelera la germinación. Yo no siempre lo hago, pero cuando tengo afán, sí.

---

## 3. Sembrando las semillas

Luego las esparzo por toda la superficie de la tierra, como si estuviera tirando sal en la comida. No las pongo en filas ni nada, las tiro parejas por todo el recipiente.

**No las amontones mucho.** Deja espacio entre cada semilla, más o menos el ancho de un dedo. Así cada plantita tendrá su lugar y no se van a pelear por la luz y el agua.

Encima les pongo una capa delgadita de tierra, apenas lo suficiente para que no queden al aire. Más o menos medio centímetro. Si las entierras muy hondo, se tardan en salir o no salen.

---

## 4. El riego inicial: clave del éxito

El cilantro necesita humedad para germinar, así que los primeros días lo mantengo rociado con agua. Yo uso una botella con huequitos en la tapa para rociar suavecito, como una llovizna.

**Cuidado:** No lo inundes. El exceso de agua pudre las semillas. Lo ideal es que la tierra esté húmeda, como una esponja escurrida.

Riega dos veces al día en estos primeros días: una en la mañana y otra en la tarde. A los cinco o seis días ya empiezan a asomarse los brotecitos, como unos pelitos verdes.

---

## 5. Crecimiento y ubicación

Cuando ya están más grandecitos, del tamaño de tu dedo meñique, lo coloco en un sitio donde reciba sol suave. El cilantro no aguanta el sol duro del mediodía, se quema y se pone amarillo. Le gusta el sol de la mañana o de la tarde, más suavecito.

Si lo tienes adentro de la casa, ponlo cerca de una ventana donde entre luz indirecta. El cilantro crece bien con luz natural, no necesariamente sol directo.

---

## 6. Cuidados durante el crecimiento

A diferencia de otras plantas, el cilantro crece parejo y rápido. En unas tres o cuatro semanas ya está listo para empezar a cosechar.

**Riego:** Lo riego día de por medio, o todos los días si está haciendo mucho calor. La tierra debe estar siempre húmeda, pero sin charcos.

**Fertilización:** Cada dos semanas le echo un poquito de abono casero o agua de cáscara de huevo. Eso hace que las hojas salgan más verdes y sabrosas.

**Plagas:** El cilantro casi no tiene plagas. A veces salen unos pulgoncitos, pero con agua jabonosa se van. Yo mezclo un poquito de jabón de barra en agua y lo rocío. Funciona muy bien.

---

## 7. Cosechando el cilantro

Lo mejor es ir cortándolo de a poquito, siempre las hojas de afuera, las más grandes. Esas son las primeras que maduran. Corta con tijeras o con los dedos, con cuidado de no arrancar la planta completa.

**Nunca cortes todo de una vez.** Deja siempre el centro de la planta para que siga creciendo. Así puedes estar cosechando por varios meses.

Cuando la planta empiece a tirar flor (una sombrillita blanca), las hojas se ponen amargas. Ahí ya no sirve para cocinar, pero puedes dejar que se seque y recoger las semillas para volver a sembrar.

---

## 8. Siembra escalonada: el secreto de Don Isaías

Si quieres tener cilantro todo el tiempo, lo mejor es hacer **siembra escalonada**. Eso significa sembrar cada dos o tres semanas una nueva tanda en otro recipiente.

Así, cuando una planta ya está vieja, la otra está en su mejor momento, y la siguiente está brotando. **Nunca te quedas sin cilantro fresco.**

Yo siempre tengo tres o cuatro materas rotando. Es un poquito más de trabajo al principio, pero después ya es automático.

---

## 9. Problemas comunes y soluciones

**Si el cilantro se pone amarillo:** Puede ser exceso de sol o falta de agua. Muévelo a un lugar más fresco y riega más seguido.

**Si crece muy lento:** Puede ser falta de nutrientes. Échale un poco de compost o abono.

**Si se cae o se dobla:** Puede ser exceso de agua. Deja que la tierra se seque un poco antes de volver a regar.

**Si tira flor muy rápido:** Es por estrés. Revisa que no le falte agua y que no esté en sol muy fuerte.

---

## 10. Reflexión de Don Isaías

El cilantro es una planta noble. No pide mucho, pero da bastante. Con un poquito de atención y cariño, te acompaña en la cocina durante meses.

**Así es como lo he hecho toda la vida, y te aseguro que funciona muy bien.**

Empieza con poco, aprende observando, y verás que pronto le agarras el tiro. La tierra siempre responde cuando uno la trata con respeto 🌿💚`,
      ratings: { count: 0, total: 0, average: 0 }
    }
  ]

  const filteredMaterials = selectedCategory === 'todos' 
    ? materials 
    : materials.filter(m => m.category === selectedCategory)

  // Obtener calificaciones guardadas para cada material
  const getMaterialRating = (materialId) => {
    return materialRatings[materialId] || { count: 0, total: 0, average: 0 }
  }

  const { values, handleChange, handleSubmit, errors, isSubmitting } = useForm(
    {
      nombre: '',
      email: '',
      interes: ''
    },
    async (formValues) => {
      console.log('Solicitud de material:', formValues)
      
      // Enviar notificación por email
      const emailResult = await sendNotificationEmail('Acceso al Repositorio', formValues)
      
      if (emailResult.success) {
        showNotification('Solicitud enviada correctamente. Te contactaremos pronto.', 'success')
      } else {
        console.error('Error enviando email:', emailResult.error)
        showNotification('Solicitud recibida. Te enviaremos el acceso pronto.', 'success')
      }
    }
  )

  const handleRating = (value) => {
    if (!selectedMaterial) return
    
    const materialId = selectedMaterial.id
    const currentRating = materialRatings[materialId] || { count: 0, total: 0, average: 0 }
    
    const newCount = currentRating.count + 1
    const newTotal = currentRating.total + value
    const newAverage = newTotal / newCount
    
    const updatedRatings = {
      ...materialRatings,
      [materialId]: {
        count: newCount,
        total: newTotal,
        average: parseFloat(newAverage.toFixed(1))
      }
    }
    
    setMaterialRatings(updatedRatings)
    localStorage.setItem('material-ratings', JSON.stringify(updatedRatings))
    setUserRating(value)
    
    showNotification(`¡Gracias por tu calificación de ${value} estrellas! Promedio: ${newAverage.toFixed(1)} ⭐`, 'success')
  }

  const closeMaterialViewer = () => {
    setSelectedMaterial(null)
    setUserRating(0)
    setHoveredRating(0)
  }

  const openMaterial = (material) => {
    setSelectedMaterial(material)
    setUserRating(0)
    setHoveredRating(0)
  }

  // Función para renderizar markdown básico
  const renderMarkdown = (text) => {
    if (!text) return ''
    
    return text
      // Títulos H1
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Títulos H2
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      // Títulos H3
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      // Negritas
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      // Separadores
      .replace(/^---$/gim, '<hr />')
      // Listas con números
      .replace(/^\d+\.\s+(.*$)/gim, '<li>$1</li>')
      // Listas con guiones
      .replace(/^[-✓✗]\s+(.*$)/gim, '<li>$1</li>')
      // Párrafos (doble salto de línea)
      .split('\n\n')
      .map(para => {
        if (para.includes('<h1>') || para.includes('<h2>') || para.includes('<h3>') || 
            para.includes('<hr') || para.includes('<li>')) {
          return para
        }
        return para.trim() ? `<p>${para.replace(/\n/g, '<br />')}</p>` : ''
      })
      .join('\n')
      // Envolver listas
      .replace(/(<li>.*?<\/li>\s*)+/gs, '<ul>$&</ul>')
  }

  return (
    <div className="repositorio">
      <Hero 
        title="Repositorio de Saberes"
        text="Explora nuestra colección de videos, guías y testimonios documentando las prácticas tradicionales de agricultura transmitidas por la generación Silver."
        small
      />

      {selectedMaterial && (
        <div className="material-viewer-overlay" onClick={closeMaterialViewer}>
          <div className="material-viewer" onClick={(e) => e.stopPropagation()}>
            <button className="material-viewer__close" onClick={closeMaterialViewer}>
              ✕
            </button>
            
            <div className="material-viewer__content">
              <div className="material-viewer__header">
                <span className={`material-type material-type--${selectedMaterial.type}`}>
                  {selectedMaterial.type === 'video' ? '🎥 Video' : '📄 Guía'}
                </span>
                <span className="material-level">{selectedMaterial.level}</span>
              </div>

              <h2 className="material-viewer__title">{selectedMaterial.title}</h2>
              
              <div className="material-viewer__meta">
                <p className="material-teacher">👤 {selectedMaterial.teacher}</p>
                <p className="material-duration">⏱️ {selectedMaterial.duration}</p>
              </div>

              {getMaterialRating(selectedMaterial.id).count > 0 && (
                <div className="material-average-rating">
                  <span className="rating-stars-display">
                    {'⭐'.repeat(Math.round(getMaterialRating(selectedMaterial.id).average))}
                  </span>
                  <span className="rating-info">
                    {getMaterialRating(selectedMaterial.id).average} / 5 
                    ({getMaterialRating(selectedMaterial.id).count} {getMaterialRating(selectedMaterial.id).count === 1 ? 'calificación' : 'calificaciones'})
                  </span>
                </div>
              )}

              {selectedMaterial.type === 'video' ? (
                <div className="material-viewer__video">
                  <iframe
                    width="100%"
                    height="500"
                    src={selectedMaterial.videoUrl}
                    title={selectedMaterial.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <div className="material-viewer__text">
                  <div 
                    className="material-content" 
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(selectedMaterial.content) }}
                  />
                </div>
              )}

              <div className="material-viewer__rating">
                <h3>¿Qué te pareció este material?</h3>
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`star ${star <= (hoveredRating || userRating) ? 'active' : ''}`}
                      onClick={() => handleRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
                {userRating > 0 && (
                  <p className="rating-message">Tu calificación: {userRating} estrellas</p>
                )}
              </div>

              <div className="material-tags">
                {selectedMaterial.tags.map(tag => (
                  <span key={tag} className="material-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="repository-content section">
        <div className="container">
          <div className="filters">
            <h3 className="filters__title">Filtrar por categoría</h3>
            <div className="filters__buttons">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span className="filter-btn__icon">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="materials__grid">
            {filteredMaterials.map((material, index) => (
              <motion.div
                key={material.id}
                className="material-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="material-card__header">
                  <span className={`material-type material-type--${material.type}`}>
                    {material.type === 'video' ? '🎥 Video' : '📄 Guía'}
                  </span>
                  <span className="material-level">{material.level}</span>
                </div>
                
                <div className="material-card__content">
                  <h3 className="material-card__title">{material.title}</h3>
                  <div className="material-card__meta">
                    <p className="material-teacher">👤 {material.teacher}</p>
                    <p className="material-duration">⏱️ {material.duration}</p>
                  </div>
                  <p className="material-card__description">{material.description}</p>
                  
                  <div className="material-tags">
                    {material.tags.map(tag => (
                      <span key={tag} className="material-tag">{tag}</span>
                    ))}
                  </div>

                  {getMaterialRating(material.id).count > 0 && (
                    <div className="material-card-rating">
                      <span className="rating-stars-small">
                        {'⭐'.repeat(Math.round(getMaterialRating(material.id).average))}
                      </span>
                      <span className="rating-count">
                        {getMaterialRating(material.id).average} ({getMaterialRating(material.id).count})
                      </span>
                    </div>
                  )}
                </div>

                <div className="material-card__footer">
                  <Button primary onClick={() => openMaterial(material)}>Ver Material</Button>
                  <button className="btn-icon" title="Guardar">
                    ⭐
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredMaterials.length === 0 && (
            <div className="empty-state">
              <p>No se encontraron materiales en esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      <section className="contact-section section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>¿No encuentras lo que buscas?</h2>
              <p>Déjanos tus datos y cuéntanos qué material te gustaría encontrar en nuestro repositorio. Trabajamos constantemente para ampliar nuestra colección de saberes.</p>
              <div className="contact-stats">
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Videos disponibles</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Guías descargables</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">20+</span>
                  <span className="stat-label">Seniors colaboradores</span>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre completo *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={values.nombre}
                  onChange={handleChange}
                  className={errors.nombre ? 'error' : ''}
                  placeholder="Tu nombre"
                />
                {errors.nombre && <span className="error-message">{errors.nombre}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="tu@email.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="interes">¿Qué material te gustaría ver? *</label>
                <textarea
                  id="interes"
                  name="interes"
                  rows="4"
                  value={values.interes}
                  onChange={handleChange}
                  className={errors.interes ? 'error' : ''}
                  placeholder="Cuéntanos sobre qué tema te gustaría aprender..."
                />
                {errors.interes && <span className="error-message">{errors.interes}</span>}
              </div>

              <Button primary type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Repositorio
