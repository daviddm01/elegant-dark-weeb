# elegant-dark-weeb

Skill para Claude Code (y cualquier IA) que reproduce al milímetro el estilo visual de una wiki de videojuegos: tema oscuro con acento dorado, tarjetas flip, brasas animadas, panel lateral translúcido, Tier List y precios en verde.

## Contenido

- `SKILL.md`: instrucciones, tokens, componentes, reglas y antipatrones.
- `assets/base.css`: CSS real del sistema de diseño.
- `assets/styles.full.reference.css`: copia íntegra de la hoja de estilos original como referencia.
- `assets/card-flip.js`: tarjeta flip (`flipFace`).
- `assets/demo.html`: página de muestra (sírvela por HTTP, usa módulos ES).
- `assets/media/`: fuente Barlow Condensed (licencia OFL).

## Instalación en Claude Code

Clona el repo dentro de tu carpeta de skills:

```bash
git clone https://github.com/daviddm01/elegant-dark-weeb ~/.claude/skills/elegant-dark-weeb
```

En otra IA: pásale `SKILL.md` y la carpeta `assets/` y pídele que siga el flujo obligatorio.

## Licencia de los assets

La fuente Barlow Condensed se distribuye bajo SIL OFL (`assets/media/OFL.txt`). El resto del contenido es de su autor.
