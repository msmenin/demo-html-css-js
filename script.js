
// Wait for DOM to be fully loaded before executing
document.addEventListener('DOMContentLoaded', () => {


  const productGrid = document.getElementById('product-grid');
  const searchInput = document.getElementById('search-input');
  const addProductBtn = document.getElementById('add-product-btn');

  // Product Data Objects

  const initialProducts = [
    {
      title: 'Premium Watch',
      description: 'Elegant timepiece with stainless steel band and water-resistant design.',
      price: '$299.99',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      alt: 'Premium Watch'
    },
    {
      title: 'Wireless Headphones',
      description: 'High-fidelity audio with active noise cancellation and 30-hour battery life.',
      price: '$179.99',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      alt: 'Wireless Headphones'
    },
    {
      title: 'Insulated Water Bottle',
      description: 'Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12.',
      price: '$34.99',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
      alt: 'Water Bottle'
    }
  ];

  const sampleProducts = [
    {
      title: 'Leather Backpack',
      description: 'Handcrafted genuine leather backpack with laptop compartment and multiple pockets.',
      price: '$149.99',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
      alt: 'Leather Backpack'
    },
    {
      title: 'Smart Speaker',
      description: 'Voice-controlled speaker with premium sound quality and smart home integration.',
      price: '$89.99',
      image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&h=300&fit=crop',
      alt: 'Smart Speaker'
    },
    {
      title: 'Sunglasses',
      description: 'Polarized UV protection lenses with lightweight titanium frames.',
      price: '$124.99',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
      alt: 'Sunglasses'
    },
    {
      title: 'Running Shoes',
      description: 'Lightweight mesh upper with responsive cushioning for maximum comfort.',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      alt: 'Running Shoes'
    }
  ];

  // Track which sample product to add next
  let productIndex = 0;

  // Card Creation Template
  function createCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img
        src="${product.image}"
        alt="${product.alt}"
        class="product-image"
      >
      <div class="product-content">
        <h2 class="product-title">${product.title}</h2>
        <p class="product-description">${product.description}</p>
        <p class="product-price">${product.price}</p>
        <button class="btn btn-cart">Add to Cart</button>
      </div>
    `;
    return card;
  }

  // Render Initial Products
  initialProducts.forEach((product) => {
    productGrid.appendChild(createCard(product));
  });

  // Part 2a: Button Interaction (Add to Cart)
  productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-cart');
    if (!button) return;

    const card = button.closest('.product-card');
    const isAdded = button.classList.toggle('added');
    button.textContent = isAdded ? 'Added' : 'Add to Cart';
    card.classList.toggle('in-cart', isAdded);
  });

  // Part 2b: Search / Filter Feature
  searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase().trim();
    const cards = productGrid.querySelectorAll('.product-card');

    cards.forEach((card) => {
      const title = card.querySelector('.product-title').textContent.toLowerCase();
      card.classList.toggle('hidden', !title.includes(searchTerm));
    });
  });

  // Part 3: DOM Creation
  addProductBtn.addEventListener('click', () => {
    const product = sampleProducts[productIndex % sampleProducts.length];
    productIndex++;

    const newCard = createCard(product);
    productGrid.appendChild(newCard);

    // Apply current search filter to new card
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
      const title = product.title.toLowerCase();
      newCard.classList.toggle('hidden', !title.includes(searchTerm));
    }
  });

});
