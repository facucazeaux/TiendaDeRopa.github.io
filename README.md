# 

Trabajo Práctico Final — Seminario Angular 2026

## Sobre el proyecto

Para este trabajo elegí armar una tienda de ropa online. La idea fue simular un catálogo real: se puede ver la ropa disponible, cargar prendas nuevas, editarlas, eliminarlas y hasta "comprar" (lo que descuenta el stock automáticamente). Todo esto contra una API simulada con MockAPI, para practicar el consumo de una API externa con HttpClient tal como pedía el enunciado.

La app tiene dos secciones principales:

* **Catálogo**: muestra todas las prendas cargadas, con su precio, categoría, stock disponible y una etiqueta de "liquidación" para las que están en oferta. Desde acá se puede comprar, editar o eliminar cada prenda.
* **Contacto / Admin**: un formulario reactivo con validaciones para cargar prendas nuevas o editar una existente (el mismo formulario cumple las dos funciones, dependiendo de si venís de "editar" una prenda del catálogo o entrás directo a cargar una nueva).

## Funcionalidades implementadas

* **GET**: carga el catálogo completo desde MockAPI al entrar a la app.
* **POST**: alta de una prenda nueva desde el formulario de contacto.
* **PUT**: se usa en dos lugares distintos — al editar una prenda desde el catálogo, y automáticamente al "comprar" una prenda (descuenta stock).
* **DELETE**: eliminar una prenda del catálogo.
* **Formulario reactivo** con validaciones (campos requeridos, mínimos de caracteres, valores numéricos mínimos).

## StackBlitz

Proyecto editable: 'https://stackblitz.com/~/github.com/facucazeaux/TiendaDeRopa.github.io'

## Datos del estudiante

* **Nombre y Apellido:** *Facundo Cazeaux*
* **DNI:** *45890408*
* **Email:** *facundocazeaux04@gmail.com*
* **Sede:** Tandil

