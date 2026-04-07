import './App.css'
import { Editor } from '@monaco-editor/react'
// for broadcasting the changes to other users we can use monaco-binding package which will help us to bind the changes in the editor to other users in real time
import { MonacoBinding } from 'y-monaco'
//  to create  a y doc for storing the document state including the changes made on the codebase i.e called delta (code after comapring to old code) and bind it to the monaco editor we can use yjs and y-socket.io packages
import { useRef , useMemo , useState , useEffect } from 'react'
import * as Y from 'yjs'
import {SocketIOProvider} from 'y-socket.io'
function App() {
  const [username, setUsername] = useState(
    new URLSearchParams(window.location.search).get('username') || ''
  )
  const [users, setUsers] = useState([])
  const editorRef = useRef(null)
  const ydoc = useMemo(() => new Y.Doc(), [])
  const yText = useMemo(() => ydoc.getText('monaco'), [ydoc])
  const handleMount =  (editor) => {
    // Here we can initialize the Yjs document(empty doc which is yText as there is no file monaco so empty string is there) and bind it to the Monaco editor
    // For example, we can create a Yjs document and bind it to the editor like this:
    editorRef.current = editor
    const monacoBinding = new MonacoBinding(
        yText, 
        editorRef.current.getModel(), 
        new Set([editorRef.current]), 
        
        //  this property is used to track the presence and state of other users in the collaborative editing session. It allows the MonacoBinding to update the editor's state based on the changes made by other users and to reflect the presence of other users in the editor (e.g., showing their cursors or selections).
        //  so we will be able to see the changes made by other users in real time and also see their presence in the editor
    )
  }
  const handelJoin = (e) => {
    // stoping the default form submission behavior which would cause a page reload and instead we want to handle the form submission in our React component to set the username state without refreshing the page.
    e.preventDefault()
    setUsername(e.target.username.value)
    //  to make the username available in the URL as a query parameter so that it can be accessed by other components or for any other purpose we can use the window.history.pushState method to update the URL without causing a page reload. This way, we can keep the application state in sync with the URL and allow users to share their session with others by sharing the URL.
    window.history.pushState({}, "", `?username=${e.target.username.value}`)
    
  }


    useEffect(() => {
      if (username) {
        //  the provider is there to connect the Yjs document to the Socket.IO server and synchronize the changes across all connected clients. It takes the server URL, a unique room name (in this case, 'monaco'), and the Yjs document as arguments.
      const provider = new SocketIOProvider('/', 'monaco', ydoc ,{autoConnect:true})
      // this line is setting the local state field 'user' in the provider's awareness to an object containing the username. The awareness is a feature of Yjs that allows clients to share their presence and state information with each other. By setting the local state field, we are making the username available to other clients connected to the same room, allowing them to see who is currently active in the collaborative editing session.
      provider.awareness.setLocalStateField('user', { username})
      const states = Array.from(provider.awareness.getStates().values())
      const users = states.filter(state =>state.user && state.user.username).map(state => state.user)
      setUsers(users)
      provider.awareness.on('change', () => {
        //  making sure that whenever there is a change in the awareness (e.g., a user joins or leaves), we update the list of users in the state by extracting the user information from the awareness states and setting it to the users state variable. This allows us to keep track of all connected users and their presence in the collaborative editing session.
        const states = Array.from(provider.awareness.getStates().values())
        const users = states.filter(state =>state.user && state.user.username).map(state => state.user)
        setUsers(users)
      })
      // this function is used to handle the beforeunload event, which is triggered when the user is about to leave the page (e.g., by closing the tab or navigating away or reloading the page). In this function, we are setting the local state field 'user' in the provider's awareness to null, which indicates that the user has left the collaborative editing session. This allows other clients to update their presence information and reflect that the user has disconnected.
      function handleBeforeUnload() {
        provider.awareness.setLocalStateField('user', null)
      }
      window.addEventListener('beforeunload', handleBeforeUnload)
      //  monacoBinding is the instance of MonacoBinding class which binds the Yjs document (yText) to the Monaco editor. It takes the Yjs text type, the Monaco editor model, a set of Monaco editor instances (in this case, just one), and the provider's awareness as arguments. The awareness is used to track the presence and state of other users in the collaborative editing session.
      
    return () => {
      
      provider.disconnect()
      window.removeEventListener('beforeunload', handleBeforeUnload)  
      }
    }
  } , [
      username
    , ])
  if (!username) {
    return (
      <main className='h-screen w-full flex items-center justify-center bg-gray-950'>
        <form 
        onSubmit={handelJoin}
        className='bg-gray-800 p-4 rounded-md'>
          <h1 className='text-white text-lg mb-4'>Enter your username</h1>
          <input
            type="text"
            className='w-full p-2 rounded-md bg-gray-700 text-white'
            name='username'
          />
          <button
            className='mt-4 w-full p-2 rounded-md bg-blue-600 text-white'
          >
            Join
          </button>
        </form>
      </main>
    )
  }
  return (
    <main className='h-screen bg-gray-950 w-full flex gap-4 p-4'>
      <aside className='w-1/4 h-full bg-gray-800 text-white '>
      <h2 className='text-2xl font-bold mb-4 p-4'>Users</h2>
        <ul>
          {users.map((user, index) => (
            <li key={index} className='mb-2 p-4 bg-gray-700 rounded-md'>
              {user.username}
            </li>
          ))}
        </ul>
      </aside>
      <section className='w-3/4 h-full bg-gray-900 text-white '>
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// Write your code here"
          theme="vs-dark"
          onMount={handleMount}
        />
      </section>
    </main>
  )
}

export default App
