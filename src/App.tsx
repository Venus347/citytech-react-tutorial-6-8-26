import {useState} from 'react';

    const Message = ({text}) =>{
        return <>
        <p>
            {text}
            </p>
        </>;
    }
const App = () => {
const [messages, setMessages] = useState([]);
return<>

    <h1> 
        Chatroom!
    </h1>
    <p>
        Welcome to my mansion
    </p>
        
    
    {
        messages.map(
            (text, index) => <Message text={text} />
        )
    }
    <form onSubmit = {(event) => {
        event.preventDefault();
    //determine what the new message is
        const new_message = event.target.incoming_text.value;
    //add the new message to the message syaye
        setMessages([...messages, new_message]);
        document.getElementById('incoming_text').value = '';
        
    }
    <input/>
    <button>
        send
    </button>
  </>;

}
export default App;
//base boilerplate; defines a function, anonymous function, exporting so other files can use it

