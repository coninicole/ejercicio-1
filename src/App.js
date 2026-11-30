import React, { Component } from "react";

//Componente hijo.
function ProductItem({ product, onAddToCart}) {
  return (
    <li>
      {product.name} - ${product.price}{' '}
      <button type="button" onClick={() => onAddToCart(product)}>
        Agregar al carrito
      </button>
    </li>
  );
}

//Componente Padre.
class ProductList extends Component {
  state= {
    product: [
      {id: 1, name: 'Nintendo switch 2', price: 600000},
      {id: 2, name: 'Oculus Quest 3', price: 430000},
      {id: 3, name: 'PlayStation 5', price: 500000}
    ],
    cart:[]
  };

  //Callback desde componente hijo a componente padre.
  handleAddToCart = (product) => {
    this.setState((prevState) => ({
      cart: [...prevState.cart, product]
    }));
  };

  render() {
    return (
      <div>
        <h2>Lista de productos</h2>
        <ul>
          {this.state.product.map((product) => (
            <ProductItem
            key={product.id}
            product={product}
            onAddToCart={this.handleAddToCart}
            />
          ))}
        </ul>

        <h2>Carrito de compras</h2>
        {this.state.cart.length === 0 ? (
          <p>El carrito está vacío</p>
        ) : (
          <ul>
            {this.state.cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

class App extends Component {
  render() {
    return (
      <div>
        <h1> Catálogo y Carrito</h1>
        <ProductList />
      </div>
    );
  }
}
export default App;