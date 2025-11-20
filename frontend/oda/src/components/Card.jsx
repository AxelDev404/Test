import './component.css'

export default function Card({id , img ,titolo , prezzo , children})
{

    return(
        
        <div className='card'>
            
            <img src={img} />   

            <div className='card-content'>
             
                <h3>{titolo} <hr /></h3>
                <p>{children}</p>
                
                <div className="card-price"> €{prezzo} a persona</div>
                <button>Scopri di piu</button>

            </div>

        </div>
       

    );

}