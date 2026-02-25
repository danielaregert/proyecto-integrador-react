## Arrancando a desarrollar con vite y react
`npm create vite@latest ./ -- --template react`

## Incorporando tailwind al proyecto
npm install tailwindcss @tailwindcss/vite


## acomodar el arcxhivo vite.config.js
`
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
  css: {
    devSourcemap: true,
  }
})


``
## extension de tailwind
bradlc.vscode-tailwindcss

## Tailwind CheatSheet

<https://nerdcave.com/tailwind-cheat-sheet>
<https://www.creative-tim.com/twcomponents/cheatsheet>
<https://flyonui.com/blog/tailwind-css-cheatsheets/>

## Extension para q no se vean todas las clases de Tailwind

stivo.tailwind-fold

