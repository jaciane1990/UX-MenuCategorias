import { useState } from 'react';
import './App.css';

function App() {
  // Estados para controlar quais submenus estão abertos no mobile
  const [produtosOpen, setProdutosOpen] = useState(false);
  const [promocoesOpen, setPromocoesOpen] = useState(false);

  // Função que alterna o submenu clicado e fecha o outro (opcional)
  function toggleSubmenu(menu) {
    if (menu === 'produtos') {
      setProdutosOpen(!produtosOpen);
      setPromocoesOpen(false);
    } else if (menu === 'promocoes') {
      setPromocoesOpen(!promocoesOpen);
      setProdutosOpen(false);
    }
  }

  return (
    <div className="App">
      <nav className="navbar">
        <input type="checkbox" id="menu-toggle" />
        <label htmlFor="menu-toggle" className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </label>

        <ul className="menu">
          <li><a href="#">Início</a></li>

          <li className={`has-submenu ${produtosOpen ? 'open' : ''}`}>
            {/* No mobile, o link vira botão que abre submenu */}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleSubmenu('produtos');
              }}
              aria-expanded={produtosOpen}
              aria-controls="submenu-produtos"
              className="submenu-btn"
            >
              Produtos ▾
            </button>

            <ul className="submenu" id="submenu-produtos" style={{ display: produtosOpen ? 'block' : 'none' }}>
              <li><a href="#">Eletrônicos</a></li>
              <li><a href="#">Roupas</a></li>
              <li><a href="#">Acessórios</a></li>
              <li><a href="#">Calçados</a></li>
            </ul>
          </li>

          <li className={`has-submenu ${promocoesOpen ? 'open' : ''}`}>
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleSubmenu('promocoes');
              }}
              aria-expanded={promocoesOpen}
              aria-controls="submenu-promocoes"
              className="submenu-btn"
            >
              Promoções ▾
            </button>

            <ul className="submenu" id="submenu-promocoes" style={{ display: promocoesOpen ? 'block' : 'none' }}>
              <li><a href="#">Descontos</a></li>
              <li><a href="#">Lançamentos</a></li>
              <li><a href="#">Ofertas Relâmpago</a></li>
            </ul>
          </li>

          <li><a href="#">Contato</a></li>
        </ul>
      </nav>

      <main>
        <h1>Bem-vindo à nossa Loja!</h1>
        <p>Confira nossos produtos e promoções.</p>
      </main>
    </div>
  );
}

export default App;
