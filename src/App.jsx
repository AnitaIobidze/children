import { useState } from 'react'
import './App.css'
import Container from "./components/container"

function App() {
  const [homeClicked, setHomeClicked]=useState(true)
  const [aboutClicked, setAboutClicked]=useState(false)
  const [servicesClicked, setServicedClicked]=useState(false)
  const [contactClicked, setContactClicked]=useState(false)

  function openHome(){
    setHomeClicked(true)
    setAboutClicked(false)
    setContactClicked(false)
    setServicedClicked(false)
  }
  function openAbout(){
    setHomeClicked(false)
    setAboutClicked(true)
    setServicedClicked(false)
    setContactClicked(false)
  }
  function openServices(){
    setHomeClicked(false)
    setAboutClicked(false)
    setServicedClicked(true)
    setContactClicked(false)
  }
  function openContact(){
    setHomeClicked(false)
    setAboutClicked(false)
    setServicedClicked(false)
    setContactClicked(true)
  }

  return (
    <>
      <div className='main-container'>
        <div className='btn-container'>
          <button  onClick={openHome} className={homeClicked? "btn clicked": "btn"}>Home</button>
          <button className={aboutClicked? "btn clicked": "btn"} onClick={openAbout}>About</button>
          <button className={servicesClicked? "btn clicked": "btn"} onClick={openServices}>Services</button>
          <button className={contactClicked? "btn clicked": "btn"} onClick={openContact}>Contact</button>
        </div>
        <Container open={homeClicked} title="Welcome Home" description="This is the home tab content. Notice how we're using React children to pass content to the TabPanel component.">
          <li>React children allow flexible component composition</li>
          <li>Children can be an valid React element</li>
          <li>This makes components reusable and composable</li>
          <li>The props. children prop contains everything between component tags</li>
          <div className='lined-div'>
            <h4>Key Consept:</h4>
            <p>The TabPanel component receives its content as children and displays it when the tab is active.</p>
          </div>
        </Container>
        <Container open={aboutClicked} title="About Us" description="This tab demonstrates how children can contain complex JSX structures. The TabPanel component receives these children and displays them when the tab is active.">
          <div className='lined-div column'>
            <h4>React Children Concepts:</h4>
            <li>props.children - Special prop that contains content between component tags</li>
            <li>Context API - Used here to share state between Tab components</li>
            <li>Composition - Building complex UIs from simple, reusable components</li>
          </div>
          <p>Each TabPanel receives its content as children, making the tabs component flexible and reusable.</p>
        </Container>
        <Container open={servicesClicked} title="Our Services" description="Here are the services we offer:">
          <div className='service-div'>
            <div className='cards'>
              <h2>Service 1</h2>
              <p>Description of service one. This demonstrates how children can contain complex structures.</p>
            </div>
            <div className='cards'>
              <h2>Service 2</h2>
              <p>Description of service two. Each TabPanel can have different content structures.</p>
            </div>
            <div className='cards'>
              <h2>Service 3</h2>
              <p>Description of service three. The children prop makes this all possible!</p>
            </div>
          </div>
        </Container>
        <Container open={contactClicked} title="Contact Us" description="Get in touch with us using the form below:">
          <div className='form column'>
            <label>Nmae</label>
            <input type="text" name="name" placeholder="Your name" />
            <label>Gmail</label>
            <input type="email" name="email" placeholder="yourname@gmail.com" />
            <label>Message</label>
            <input type="message" name="message" placeholder="Your message here..." />
            <button className='send-btn'>Send Message</button>
          </div>
        </Container>
      </div>
    </>
  )
}

export default App
