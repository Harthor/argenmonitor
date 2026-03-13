# Argen Monitor

Tablero web de transparencia legislativa argentina. Permite seguir legisladores,
votos, bloques y posturas con trazabilidad a fuentes oficiales de HCDN.

## Como abrirlo

```bash
cd /home/gaston
python3 -m http.server 8010
```

Abrir: `http://127.0.0.1:8010/argen-monitor-prototype/`

## Estructura

```
index.html          5 vistas con tabs + modal de perfil
app.js              Aplicacion JS (vanilla, sin framework)
styles.css          Tema oscuro, responsive
deputies-data.js    257 diputados reales del CSV oficial HCDN
senators-data.js    72 senadores reales del sitio oficial del Senado
issues-data.js      15 temas legislativos con posiciones por diputado
assets/photos/      Fotos de legisladores demo
scripts/
  generate_issues_data.py   Genera issues-data.js desde HTMLs de HCDN
```

## Vistas

| Tab | Contenido |
|-----|-----------|
| **Inicio** | Buscador, ultimas votaciones con barras de resultado |
| **Legisladores** | Tabla sorteable con filtros (camara, bloque, provincia). Click abre perfil |
| **Bloques** | Barras de alineamiento y bubble chart por bloque. Click muestra integrantes |
| **Declaraciones** | Feed de declaraciones, tweets y entrevistas de legisladores |
| **Votaciones** | Lista de temas. Click muestra resultado, barra de votos, desglose por bloque |

El **perfil individual** se abre como modal desde cualquier vista: foto, asistencia,
alineamiento, historial de votos reales por tema, posturas inferidas.

## Datos

| Dato | Fuente | Estado |
|------|--------|--------|
| 257 diputados (nombre, bloque, provincia, foto) | CSV oficial HCDN | Real |
| 72 senadores (nombre, bloque, provincia) | Sitio oficial Senado | Real (nombres y bloques) |
| 15 temas con posiciones por diputado | Votaciones nominales HCDN | Real (scrapeado) |
| Asistencia y alineamiento senadores | Valores representativos | Demo |
| Posturas en `themes` de cada diputado | Hardcoded | Demo |

## Pipeline: generate_issues_data.py

Genera `issues-data.js` a partir de HTMLs descargados de HCDN. Ver docstring
del script para instrucciones completas.

## Fuentes oficiales

- https://www.hcdn.gob.ar/diputados/
- https://votaciones.hcdn.gob.ar/
- https://www.senado.gob.ar/senadores/listados/agrupados-por-bloques
