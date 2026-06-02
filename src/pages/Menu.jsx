import '../styles/Menu.css'

const menuItems = [
  { id: 1, name: 'Greek Salad', description: 'Tomatoes, cucumbers, olives, red onion, and feta.', price: '$12' },
  { id: 2, name: 'Braciole', description: 'Beef rolled with prosciutto, herbs, and tomato sauce.', price: '$28' },
  { id: 3, name: 'Lamb Skewers', description: 'Marinated lamb with herb couscous and lemon yogurt.', price: '$24' },
  { id: 4, name: 'Baklava', description: 'Layered phyllo pastry with walnuts, pistachio, and honey.', price: '$8' },
]

function Menu() {
  return (
    <section className="menu" aria-labelledby="menu-heading">
      <h1 id="menu-heading">Our Menu</h1>
      <div className="menu-grid" role="list">
        {menuItems.map((item) => (
          <article key={item.id} className="menu-item" role="listitem" aria-label={item.name}>
            <h2>{item.name}</h2>
            <p className="menu-description">{item.description}</p>
            <p className="menu-price" aria-label={`Price: ${item.price}`}>
              {item.price}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Menu
