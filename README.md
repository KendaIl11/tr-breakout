# TR Breakout

Un joc de Breakout desenvolupat amb Phaser en català.

## Característiques

- Sistema de puntuació: +20 punts per bloc trencat, -10 punts quan cau la pilota
- Pantalla de victòria quan es trenquen tots els blocs
- Efectes visuals amb partícules
- Controles amb ratolí

## Com jugar

1. Mou el ratolí per controlar la pala
2. Clica per llançar la pilota
3. Trenca tots els blocs per guanyar
4. Evita que la pilota caui per no perdre punts

## Executar el joc

Obre `index.html` en un navegador web o utilitza un servidor local:

```bash
npm install
npm start
```

## Estructura del projecte

- `index.html` - Pàgina principal
- `src/main.js` - Configuració principal de Phaser
- `src/scenes/` - Escenes del joc (Boot, Preloader, Game, GameOver, Victory)
- `assets/` - Recursos gràfics i sons
- `phaser.js` - Biblioteca Phaser
