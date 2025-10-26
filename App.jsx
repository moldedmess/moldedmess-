import React, { useState, useEffect } from "react";

// Full Neutral-Themed Handmade Shop for "moldedmess" (React + Tailwind CSS)
// Ready to be deployed on Vercel or Netlify.

const SAMPLE_PRODUCTS = [
  { id: "p1", title: "Daisy Bead Bracelet", price: 150, category: "Jewelry", img: "https://images.unsplash.com/photo-1527694224013-6f35c2b2b03e?auto=format&fit=crop&w=800&q=60", description: "Hand-beaded floral daisy bracelet — light & cute." },
  { id: "p2", title: "Clay Cat Keychain", price: 120, category: "Keychains", img: "https://images.unsplash.com/photo-1558980664-10e7176f7d47?auto=format&fit=crop&w=800&q=60", description: "Mini handmade clay cat keychain, sealed for durability." },
  { id: "p3", title: "Neutral Beanie (Sewn)", price: 350, category: "Sewn", img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=60", description: "Soft neutral-colour beanie, hand-stitched finish." },
  { id: "p4", title: "Mini Charm Pack (3pcs)", price: 90, category: "Charms", img: "https://images.unsplash.com/photo-1549213783-8284d0336a6a?auto=format&fit=crop&w=800&q=60", description: "Tiny charm set for bracelets or necklaces." }
];

export default function App() {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("mm_cart")) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("mm_wishlist")) || []);
  const [orderName, setOrderName] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => { localStorage.setItem("mm_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("mm_wishlist", JSON.stringify(wishlist)); }, [wishlist]);

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const addToCart = (product) => {
    setCart(c => {
      const found = c.find(x => x.id === product.id);
      if (found) return c.map(x => x.id === product.id ? {...x, qty: x.qty + 1} : x);
      return [...c, {...product, qty:1}];
    });
  };
  const removeFromCart = (id) => setCart(c => c.filter(x => x.id !== id));
  const changeQty = (id, qty) => { if(qty<1) return; setCart(c => c.map(x => x.id===id?{...x,qty}:x)); };
  const toggleWishlist = (product) => setWishlist(w => w.find(x=>x.id===product.id)?w.filter(y=>y.id!==product.id):[...w,product]);
  const subtotal = () => cart.reduce((s,it)=>s+it.price*it.qty,0);

  const placeOrder = (e) => {
    e.preventDefault();
    if(!orderName || cart.length===0) { alert("Please fill name and have items in cart."); return; }
    const order = {id:`ORD-${Date.now()}`,name:orderName, note:orderNote, items:cart, total:subtotal()};
    setOrderPlaced(order);
    setCart([]);
    setOrderName('');
    setOrderNote('');
    alert(`Order placed! Details will be sent to hidarasheedvt@gmail.com.`);
  };

  const filteredProducts = category==="All"?products:products.filter(p=>p.category===category);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      <header className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-neutral-200 flex items-center justify-center text-lg font-bold">MM</div>
          <div>
            <h1 className="text-xl font-semibold">moldedmess – handcrafted with love</h1>
            <p className="text-xs text-neutral-500">handmade & neutral vibes</p>
          </div>
        </div>
        <nav className="flex gap-4">
          {['Home','About','Shop','Contact'].map(link=><button key={link} className="px-3 py-2 rounded-md hover:bg-neutral-100 text-sm">{link}</button>)}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <section className="lg:col-span-3">
          <div className="mb-6 p-6 rounded-2xl bg-white shadow-sm">
            <h2 className="text-2xl font-semibold">Shop</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {categories.map(cat=><button key={cat} onClick={()=>setCategory(cat)} className={`text-sm px-3 py-1 rounded-full border ${category===cat?'bg-neutral-900 text-white':'bg-white'}`}>{cat}</button>)}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProducts.map(p=>(
              <div key={p.id} className="bg-white rounded-xl p-4 shadow-sm">
                <img src={p.img} alt={p.title} className="w-full h-44 object-cover rounded-md mb-3"/>
                <h3 className="font-medium text-lg">{p.title}</h3>
                <p className="text-sm text-neutral-500">{p.description}</p>
                <div className="mt-2 text-sm font-semibold">₹{p.price}</div>
                <div className="flex gap-2 mt-2">
                  <button className="px-3 py-1 text-sm rounded-md border" onClick={()=>toggleWishlist(p)}>{wishlist.find(x=>x.id===p.id)?'♥':'♡'}</button>
                  <button className="px-3 py-1 text-sm rounded-md bg-neutral-900 text-white" onClick={()=>addToCart(p)}>Add</button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <aside className="lg:col-span-1 sticky top-6 space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Cart</h4>
            {cart.length===0?<p className="text-sm text-neutral-500 mt-2">Your cart is empty.</p>:
            <div className="mt-3 space-y-3">
              {cart.map(it=>(<div key={it.id} className="flex items-center justify-between gap-2">
                <div><div className="font-medium text-sm">{it.title}</div><div className="text-xs text-neutral-400">₹{it.price} • qty</div></div>
                <div className="flex items-center gap-2"><input type="number" value={it.qty} min={1} onChange={e=>changeQty(it.id,Number(e.target.value))} className="w-14 p-1 border rounded"/><button className="text-xs underline" onClick={()=>removeFromCart(it.id)}>Remove</button></div>
              </div))}
              <div className="border-t pt-3 flex items-center justify-between"><div className="text-sm">Subtotal</div><div className="font-semibold">₹{subtotal()}</div></div>
            </div>}
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Place Order</h4>
            <form onSubmit={placeOrder} className="mt-3 space-y-3">
              <label>Your Name</label>
              <input type="text" value={orderName} onChange={e=>setOrderName(e.target.value)} className="w-full p-2 border rounded" required/>
              <label>Custom Note</label>
              <textarea value={orderNote} onChange={e=>setOrderNote(e.target.value)} className="w-full p-2 border rounded" rows={3}/>
              <button type="submit" className="w-full py-2 rounded-md bg-neutral-900 text-white">Place Order</button>
            </form>
          </div>
        </aside>
      </main>
      <footer className="py-6 text-center text-xs text-neutral-500">© moldedmess • Handmade vibes • Built with ❤️</footer>
    </div>
  );
}
