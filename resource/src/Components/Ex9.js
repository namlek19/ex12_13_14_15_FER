import React, { useState } from 'react'

// Exercise 1
const Profile = () => (
  <div>
    <h3>Lê Đức Nam</h3>
    <p>I am a student at FPT University, studying Software Engineering.</p>
  </div>
)

// Exercise 2
const HelloWorld = () => (
  <h3>Hello, World!</h3>
)

// Exercise 3
const Counter = () => {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  )
}

// Exercise 4
const Title = ({ text }) => (
  <h4 style={{ color: 'orange' }}>{text}</h4>
)

const Description = ({ text }) => (
  <p style={{ color: 'gray' }}>{text}</p>
)

const Image = ({ url }) => (
  <div style={{ width: 100, minHeight: 100, background: '#f5e6a3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    {url ? <img src={url} alt="card" style={{ width: '100%' }} /> : <span>IMG</span>}
  </div>
)

const SimpleCard = ({ item }) => (
  <div style={{ display: 'flex', border: '2px solid blue', borderRadius: 4, overflow: 'hidden', maxWidth: 400 }}>
    <Image url={item.imageUrl} />
    <div style={{ padding: '8px 12px' }}>
      <Title text={item.title} />
      <Description text={item.description} />
    </div>
  </div>
)


// Main Ex9
const Ex9 = () => {
  const cardItem = {
    title: 'A Title',
    description: 'The description goes here.',
    imageUrl: ''
  }

  return (
    <div className="container mt-4">
      <h4>1. Profile</h4>
      <Profile />
      <hr />

      <h4>2. Hello World</h4>
      <HelloWorld />
      <hr />

      <h4>3. Counter</h4>
      <Counter />
      <hr />

      <h4>4. Simple Card</h4>
      <SimpleCard item={cardItem} />
      <hr />

      <h4>5. Simple Website</h4>
      <div>
        <div style={{ background: 'orange', padding: '16px', textAlign: 'center' }}>
          <img src="/logo192.png" alt="logo" style={{ width: 80 }} />
          <nav>
            <span style={{ color: 'white', margin: '0 8px' }}>Home</span>
            <span style={{ color: 'white', margin: '0 8px' }}>About</span>
            <span style={{ color: 'white', margin: '0 8px' }}>Contact</span>
          </nav>
        </div>
        <div style={{ textAlign: 'center', padding: '16px' }}>
          <h3>About</h3>
          <p>This is the about section of the website.</p>
        </div>
        <div style={{ textAlign: 'center', padding: '16px' }}>
          <h3>Contact</h3>
          <p>For any inquiries, please contact us at example@example.com.</p>
        </div>
        <div style={{ background: '#f5e6a3', textAlign: 'center', padding: '16px' }}>
          <p>© 2023 Website. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Ex9
