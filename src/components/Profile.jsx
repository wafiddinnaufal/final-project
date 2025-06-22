//komponen baru
export function Profile({name, description, author}) {
  const style = {
    border: '1px solid black',
  };
  return (
  <div style={style}>
    
  <div>
    <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />
  </div>

    <h3>{name}</h3>
    <h3 style={{ color: 'red' }}>{description}</h3>
    <h3>Written by: {author}</h3>
  </div>
  );
}