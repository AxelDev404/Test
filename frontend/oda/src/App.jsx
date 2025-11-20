import React, { useEffect, useState } from "react";
import Card from './components/Card';
import './App.css'

function App() {

  const items = [

    { id : 1 ,  titolo : "3 WINES EXPERIENCE" , children : "Degustazione di tre vini al Rifugio del Vino e visita alla cantina e alla cantina" , prezzo :75.00 , img : 'https://images.unsplash.com/photo-1706106612907-f9b4490d5911?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'} ,
    { id : 2 ,  titolo : "5 WINES EXPERIENCE" , children : "Degustazione di 5 vini del territorio presso il rifugio dei vini in cantina e barricaia" , prezzo : 25.00 , img : 'https://plus.unsplash.com/premium_photo-1682097091093-dd18b37764a5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { id : 3 ,  titolo : "WINE AND CHEESE EXPERIENCE" , children : "Degustazione di 5 vini selezionati in abbinamento a 6 formaggi locali e visita alla cantina e barricaia" , prezzo : 34.00 , img : 'https://plus.unsplash.com/premium_photo-1673347665800-e3d345610a99?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { id : 4 ,  titolo : "TOP WINES EXPERIENCE" , children : "Degustazione di 5 vini di ala qualità accompagnati da un tagliere della gastronomia locale e visita alla cantina e barricaia" , prezzo : 45.00 , img : 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { id : 5 ,  titolo : "CÔTEAU LA TOUR EXPERIENCE" , children : "Degustazione di 5 vini accompagnati da un tagliere della gastronomia locale e visita in cantina e barricaia. Tour del vigneto di Côteau e brindisi nella torre" , prezzo : 65.00 , img : 'https://images.unsplash.com/photo-1715258415076-0a981a8a2581?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { id : 6 ,  titolo : "WINEMAKER’S EXPERIENCE" , children : " Scopri il mondo, raccontato dal nostro enologo Rafaele, dai vigneti alla cantina." , prezzo : 75.00 , img : 'https://images.unsplash.com/photo-1706106612378-b8ef4c065b4d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { id : 7 ,  titolo : "CÔTEAU LA TOUR EXPERIENCE" , children : "Degustazione di 5 vini accompagnati da un tagliere della gastronomia locale e visita in cantina e barricaia. Tour del vigneto di Côteau e brindisi nella torre medievale" , prezzo : 340.00 , img : 'https://images.unsplash.com/photo-1732918799824-6f0cde66d9d5?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},

  ]

  return (

    <div>

      <div>
      
        <h1 className="title">Prenota subito l’esperienza più adatta a te!</h1>
        
        <h2 className="subtitle">Ti aspettiamo per farti scoprire il mondo, raccontato dai nostri vini e dalla nostra storia.</h2>
        
      </div>

      <div className="grid" style={{paddingTop : '100px'}}>

        {Array.isArray(items) && items.map(i => (
            
          <Card id={i.id} img={i.img} titolo={i.titolo} prezzo={i.prezzo}>

            {i.children}

          </Card>

        ))}

      </div>

    </div>
  );
}

export default App;
