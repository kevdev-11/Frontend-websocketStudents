// import { useState } from 'react'

import { useEffect, useState } from "react";
import { AddStudents } from "./components/addStudents";
import { StudentList } from "./components/studentList";
import  {io}  from "socket.io-client"

const connectionTokenServer = () => {
  
  const socket = io.connect("http://localhost:5650", {
    transports: ["websocket"]
  });

  return socket
}

function App() {

  const [ socket ] = useState(connectionTokenServer());
  const [online, setOnline] = useState(false);
  const [students, setStudents] = useState([]);

  useEffect( () => {
  setOnline(socket.connected)
  }, [socket]);

  useEffect( () => {
    //se conecta ---> el socket escucha una info
    socket.on("connect", ()=> {
      setOnline(true)
    })
  }, [socket]);

  useEffect( () => {
    //se conecta ---> el socket escucha una info
    socket.on("disconnect", ()=> {
      setOnline(false)
    })
  }, [socket]);

  useEffect( () => {
    //se conecta ---> el socket escucha una info
    socket.on("current-students", (students)=> {
      setStudents(students)
    })
  }, [socket]);

  const vote = (id) => {
    socket.emit('vote-students', id)
  }

  return (
    <>
    <section className="container mx-auto px-5" >
      <header className="pt-7 ml-5">
      <h1 className="">Students Listed</h1>
      <hr />
      <h3>Service status</h3>
      {
        //ternario que valida si está online ---> pin verde (online) en caso de que no : (desconectado ---> offline) pin rojo
        online ? (<span className="text-green-400">online</span>) : (<span className="text-red-400">offline</span>)
      }
      {/* <span className="text-green-400">online</span>
      <span className="text-red-400">offline</span> */}
      {/* <button onClick={count}></button> */}
      </header>
      <article className=" grid grid-cols-12 gap-2">
      <div className="grid row-span-12 col-span-8">
        <StudentList data={students} vote={vote} />
      </div>
      <div className="row-span-12 col-span-4 bg-black-900 border-radius-3">
          <AddStudents>

          </AddStudents>
      </div>
      </article>
      </section>
    </>
  )
}

export default App
