import { useState } from 'react';
import './App.css'
import { Profile } from './components/Profile';
import { data } from './constants/profiles';

function App() {
  //wajib pascal

  const [count, setCount] = useState(100);
  // const [name, setName] = useState('Wafi');

  function increment () {
    setCount(count + 1);
  }

function sayHello(name) {
  alert('Hello ' + name );
}

  return (
    <>
{/* mulai navbar */}
<div className="navbar bg-black shadow-sm">
  <div className="navbar bg-black text-primary-content">
  <div className="flex-none">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
        
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
        <li><a>Movies</a></li>
        <li><a>My List</a></li>
        <li><a>New and Popular</a></li>

      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Wafi TV</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><a><u>Home</u></a></li>
      <li><a><u>Movies</u></a></li>
      <li><a><u>My List</u></a></li>
      <li><a><u>New and Popular</u></a></li>
      
    </ul>
  
  </div>  
  </div>
  <div className="flex gap-2">
    <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>

      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a onClick={() => alert('Yakin ingin keluar?')}>Logout</a>
          </li>
      </ul>
    </div>

  </div>
</div>
{/* akhir navbar */}

{/* awal carousel */}

<div className="carousel w-full width={500}">
  <div id="item1" className="carousel-item w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
      className="w-full" />
  </div>
  <div id="item2" className="carousel-item w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
      className="w-full" />
  </div>
  <div id="item3" className="carousel-item w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
      className="w-full" />
  </div>
  <div id="item4" className="carousel-item w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
      className="w-full" />
  </div>
</div>
<div className="flex w-full justify-center gap-2 py-2">
  <a href="#item1" className="btn btn-xs">1</a>
  <a href="#item2" className="btn btn-xs">2</a>
  <a href="#item3" className="btn btn-xs">3</a>
  <a href="#item4" className="btn btn-xs">4</a>
</div>

{/* akhir carousel */}


{/* mulai carousel 1 */}

<div className="carousel carousel-center rounded-box">
  <div className="carousel-item">
    <img src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp" alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img
      src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
      alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img
      src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
      alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img
      src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
      alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img src="https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp" alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp" alt="Pizza" />
  </div>
  <div className="carousel-item">
    <img
      src="https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp"
      alt="Pizza" />
  </div>
</div>

{/* akhir carousel 1 */}


{/* mulai flexbox */}
<main style={{ display: 'flex', gap: '10px'}}>
<div class="flex gap-[20px] flex-row flex-nowrap justify-start items-stretch content-stretch">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
  <div>7</div>
  <div>8</div>
  <div>9</div>
  <div>10</div>
</div>
</main>
{/* akhir flexbox */}


      <main style={{ display: 'flex', gap: '10px'}}>
        {data.map((el) => (
          <Profile 
          key={el.name + el.author}
          name={el.name} 
          description={el.description} 
          author={el.author}
          />
        ))}
      </main>










{/* Updating the screen */}
      <section>
        <div>{count}</div>
        <button onClick={() => increment()} >Click me</button>
      </section>
{/* Responding to Events */}
      <section>
        <button className="btn btn-primary" onClick={() => sayHello('User')}>Tombol Allert</button>
      </section>
    </>
  );
}

export default App