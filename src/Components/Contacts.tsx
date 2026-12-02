import React,{useState} from "react";
import { IoLogoGithub } from "react-icons/io";

const Contacts = () =>{
    
    const  sendMessage = async () =>{
        const name = document.getElementById("name").value
        const email = document.getElementById("email").value
        const message = document.getElementById("message").value
        if((name==="" || name===null) || (email==="" || email===null) || (message==="" || message===null)){
            window.alert("Compila tutti i campi per favore")
            return
        }
        console.log("Nome",name,"email:",email,"message",message)
    }
    return(
        <>
            <div id="contacts" className="box">
                <h1>Contattami</h1>
                <div className="box-email">
                    <div className="label-email">
                        <h2>Nome:<input type="text" placeholder="Nome" id="name"></input></h2>    
                    </div>
                    <div className="label-email">
                        <h2>email:<input type="email" placeholder="email" id="email"></input></h2>
                    </div>
                    <div className="label-message">
                        <h2>Messaggio:</h2>
                        <textarea placeholder="Contenuto del messaggio" id="message"></textarea>
                    </div>
                   <button onClick={sendMessage}>Invia email</button>
                </div>
                <h4 className="label-social">I miei social</h4>
                <div className="box-social">
                    <div className="imgsocialbox">
                        <a href="https://github.com/mvitali01"><img src="/images/github.png" className="social-logo"/></a>
                    </div>
                    <div className="imgsocialbox">
                        <a href="https://www.instagram.com/_michele.vitali?avpt=MXh4dm9zaTByMnhudg=="><img src="/images/instagram.png" className="social-logo"/></a>
                    </div>
                    <div className="imgsocialbox">
                        <a href="https://www.facebook.com/share/1DJqGGMrQj/"><img src="/images/facebook.png" className="social-logo"/></a>
                    </div>
                </div>
                
            </div>
        </>
    )
}
export default Contacts;