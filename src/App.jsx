import { useState } from 'react';
import { useEffect } from 'react';
import './App.css'
import { Profile } from './components/Profile';
import { data } from './constants/profiles';
import { Result } from 'postcss';


function Profiles({ name }) {
  return (
    <div className="card card-border bg-base-100 w-96">
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p>This is the description</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
  )
}


function App() {
  //wajib pascal

  const [count, setCount] = useState(0); //re-render
  const [name, setName] = useState(''); //re-render
  const [users, setUsers] = useState([]);

  function increment () {
    setCount(count + 1);
  }

  async function fetchUsers() {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );
      const result = await response.json();
      setUsers(result);
      console.log(result);
    } catch (err) {
      console.log(err);
    } finally {
    }
  }

  function sayHello(name) {
    alert('Hello ' + name );
  }

  useEffect(() => {
    return () => {

    };
  }, []);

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
        <li><a>About</a></li>
        <li><a>New and Popular</a></li>

      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Otomotif</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><a><u>Home</u></a></li>
      <li><a><u>About</u></a></li>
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

{/* mulai carousel */}
<div className="carousel w-full">
  <div id="item1" className="carousel-item w-full">
    <img
      src="https://s3-id-jkt-1.kilatstorage.id/fastnlow/2017/12/Evolusi-Sang-Godzilla-Dari-Masa-ke-Masa.jpg"
      className="w-full h-115" />
  </div>
  <div id="item2" className="carousel-item w-full">
    <img
      src="https://cdn.displate.com/artwork/640x460/2023-12-25/73058ca6e5b12e0088af7faaced322b8_156568eba90b2b2e3f3c068399f02c4a.jpg"
      className="w-full h-115" />
  </div>
  <div id="item3" className="carousel-item w-full">
    <img
      src="https://cdn.displate.com/artwork/1200x857/2024-07-14/0629136f58fd11db0dfc9281247606e3_acd2ac3bda70aa8a23e1584193d1dcf0.jpg"
      className="w-full h-115" />
  </div>
  <div id="item4" className="carousel-item w-full">
    <img
      src="https://i.pinimg.com/1200x/3d/a6/94/3da694529bc6aa8728e7086ed9d37152.jpg"
      className="w-full h-115" />
  </div>
</div>
<div className="flex w-full justify-center gap-2 py-2">
  <a href="#item1" className="btn btn-xs">1</a>
  <a href="#item2" className="btn btn-xs">2</a>
  <a href="#item3" className="btn btn-xs">3</a>
  <a href="#item4" className="btn btn-xs">4</a>
</div>

{/* akhir carousel */}




      {/* <main style={{ display: 'flex', gap: '10px'}}>
        {data.map((el) => (
          <Profile 
          key={el.name + el.author}
          name={el.name} 
          description={el.description} 
          author={el.author}
          />

        ))}

        
     
      </main> */}

<main className="flex flex-col gap-[20px] justify-center items-center h-[500px]">
  <div>
    <ul>
      {users.map((el) => (
        <Profiles key={el.id} name={el.name} />
      ))}
    </ul>
  </div>
</main>









{/* Updating the screen */}
      {/* <section>
        <div>{count}</div>
        <button onClick={() => increment()} >Click me</button>
      </section> */}
{/* Responding to Events */}
      {/* <section>
        <button className="btn btn-primary" onClick={() => sayHello('User')}>Tombol Allert</button>
      </section> */}
    </>
  );
}

export default App