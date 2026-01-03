
function card(name : string, email : string, phone : string) {
  return (
    <div className='card ' >
        <div>
          <div>
           <h1 className='text-2xl mb-4 font-bold align-text-tops' >Contact Card</h1>
          </div>
            <h1>Name : {name}</h1>
            <h1>Email :  {email}</h1>
            <h1>Phone NO :  {phone}</h1>
        </div>
    </div>
  );
}

export default card;