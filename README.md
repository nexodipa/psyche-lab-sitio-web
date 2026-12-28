# Psyche Lab | Psychology learning library

**A free Spanish-language learning resource for psychology students, instructors and independent learners.** Explore research literacy, memory and learning, biological psychology, and introductory psychometrics through examples and exercises in a browser.

[**Try the university library →**](https://nexodipa.github.io/psyche-lab-sitio-web/biblioteca.html) · [**Project home →**](https://nexodipa.github.io/psyche-lab-sitio-web/) · [**Measurement primer →**](https://nexodipa.github.io/psyche-lab-sitio-web/psicometria.html)

## Try it in one minute

1. Open the [fictional classroom example](https://nexodipa.github.io/psyche-lab-sitio-web/biblioteca.html#metodos).
2. Read the claim about sleep and grades, then choose the defensible conclusion. The exercise provides immediate feedback and encourages you to consider alternative explanations.
3. Open [the chemical synapse lesson](https://nexodipa.github.io/psyche-lab-sitio-web/biblioteca.html#neurociencia) and switch between arrival, release and response. No account or patient data is needed.

Both interactions were checked on the public site on 28 December 2026. The correlation example returned feedback for the association answer; the second and third synapse stages displayed their corresponding explanations.

[![Chemical synapse: presynaptic terminal, synaptic cleft and postsynaptic membrane](docs/synapse-preview.svg)](https://nexodipa.github.io/psyche-lab-sitio-web/biblioteca.html#neurociencia)

*Actual diagram from the interactive library, shown as one static teaching illustration. Open the lesson for the individual stages.*

## What is available

| Resource | Format |
| --- | --- |
| Research methods: association vs. causation | Fictional case and feedback; reading checklist |
| Learning and memory | Retrieval practice and spaced study example |
| Biological psychology | Interactive chemical synapse diagram |
| Measurement | Introductory psychometric simulator for learning |
| Habits and study organization | [Printable one-page Spanish worksheet](https://nexodipa.github.io/psyche-lab-sitio-web/assets/psyche-lab-un-paso-posible.pdf) |

The main site has translated interface/portfolio text; the university library and learning materials are in Spanish. Lessons link to sources including OpenStax Psychology 2e and the Dunlosky et al. study-techniques review. Referenced corrections and teaching feedback are welcome via [Issues](https://github.com/nexodipa/psyche-lab-sitio-web/issues).

**Educational scope only.** This is not psychotherapy, a diagnostic or clinical assessment service, crisis care, or a tool for interpreting a person's test results. Do not enter or share patient or student-identifying information. The project does not claim clinical authorization. The homepage's request form prepares copyable text rather than sending it. Editorial images are not photos of the project's facilities.

**Status:** the linked deployment is the public main version. The draft synaptic plasticity mini-lab ([PR #2](https://github.com/nexodipa/psyche-lab-sitio-web/pull/2)) is not part of the verified demo. No runtime or clinical validation is claimed here.

## Local development

Open `index.html` or `biblioteca.html` in a browser. Preserve the directory structure. See the Spanish documentation below for the available scope check and source files.

## Español | Psicología para estudiar

**Materiales para aprender psicología y practicar cómo se evalúa la evidencia.** Pensado para estudiantes y docentes que buscan ejemplos, guías breves y ejercicios reutilizables.

[**Abrir biblioteca universitaria →**](https://nexodipa.github.io/psyche-lab-sitio-web/biblioteca.html) · [**Conocer el proyecto →**](https://nexodipa.github.io/psyche-lab-sitio-web/)

- **Métodos:** practica la distinción entre correlación y causalidad y revisa un artículo con una lista de preguntas.
- **Aprendizaje:** prueba un plan de recuperación activa y repaso espaciado de una semana.
- **Neurociencia:** explora un esquema interactivo de la sinapsis química.
- **Hábitos:** descarga en la biblioteca la ficha imprimible de una página «Un paso posible».

**Alcance educativo:** no ofrece psicoterapia, diagnóstico, interpretación de pruebas ni atención de crisis. No introduzcas datos de pacientes.

## Alcance vigente: 13 de octubre de 2026

La web publica ofrece materiales educativos por encargo: guias de estudio,
diapositivas y plantillas de organizacion. Se retiraron las ofertas de sesiones,
orientacion psiquiatrica, evaluacion personal y revision de pruebas, asi como
los enlaces a muestras antiguas. Los apartados historicos de este documento
describen versiones anteriores, no servicios actualmente ofrecidos.

No se acredita habilitacion clinica ni se solicita informacion de pacientes.
Las imagenes editoriales no representan instalaciones propias.
El formulario prepara texto para copiar y no envia datos.

Verificacion: `node scripts/test-scope.cjs` con Playwright disponible.
Comprueba 12 idiomas, cuatro anchos, cobertura del texto traducible,
metadatos, anclas, avisos y ausencia de errores JavaScript.
Estas comprobaciones no equivalen a revision por hablantes nativos.

Sitio estatico de materiales educativos de psicologia: guias de estudio, resumenes,
mapas conceptuales, diapositivas y plantillas de organizacion de habitos y estudio.

## Lo que no es

No ofrece diagnostico, psicoterapia, atencion de crisis, evaluacion personal ni
interpretacion de pruebas. No acredita habilitacion clinica, no recibe historias
clinicas ni datos de pacientes, y no publica muestras de informes ni de revision
de pruebas. Las muestras PDF de versiones anteriores fueron retiradas del repositorio
el 27 de octubre de 2026 (siguen en el historial de git).

## Archivos

- `index.html`: estructura de la pagina.
- `styles.css`: estilos responsive.
- `script.js`: menu movil y formulario que prepara una solicitud copiable (no envia datos).
- `translations.js` y `scope-copy.js`: selector y paquetes de idioma para ES, EN, DE, FR, PT, IT, RU, CS, ZH, JA, HE y AR.
- `assets/`: imagenes editoriales (no representan instalaciones propias).

## Abrir

Abre `index.html` en el navegador o sube la carpeta completa a un hosting estatico.
