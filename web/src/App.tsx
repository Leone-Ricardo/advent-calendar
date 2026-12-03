import { Arvore } from './components/Arvore'

export default function App() {
  // Se quiser alternar entre calendário e árvore pela URL:
  // - / → árvore
  // - /#calendario → calendário (mas o hash já é usado pra token, então evite)
  return <Arvore />
}