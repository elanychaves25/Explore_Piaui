
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './App.css';

import Cabecalho from './componentes/Cabecalho';
import CartaoPerfil from './componentes/CartaoPerfil';
import Rodape from './componentes/Rodape';

function App() {
  return (
    <>
      <Cabecalho />
      <CartaoPerfil />
      <Rodape />
    </>
  );
}

export default App;
