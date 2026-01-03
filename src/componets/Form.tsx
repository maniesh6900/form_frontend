import { useEffect, useState } from 'react';
import axios from "axios";
import Card from './card';
const link = "http://localhost:3000";

 const ContactForm = () => {
    const [contact, setContact] = useState({
        name : "",
        email : "",
        phone : "",
     });
     const [res, setRes] = useState<any[]>([]);

     const handleSubmit = async (e : React.FormEvent) => {
       e.preventDefault();
       if (!validateForm()) return;
            const response = await axios.post(`${link}/api/v1/form/create`, contact);
            console.log(response.data.status);
         if (response.data.statusCode == 201) {
           resetForm();
           fetchData();
         } else {
           throw new Error('Failed to add contact.');
         }
     };


        async function fetchData(){
            const response = await axios.get(`${link}/api/v1/form/get`);
            setRes(response.data.data);
        }

        useEffect(() => {
            fetchData();
        }, []);


     const validateForm = () => {
       if (!contact.name || !contact.email || !contact.phone) {
         alert('All fields are required.');
         return false;
       }
       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
         alert('Please enter a valid email address.');
         return false;
       }
       if (!/^\d{10}$/.test(contact.phone)) {       
         alert('Please enter a valid 10-digit phone number.');
         return false;
       }
       return true;
     };

     const resetForm = () => {
       setContact({
        name : "",
        email : "",
        phone : "",
       });
     };

     return (
    <div className='h-screen w-screen'>
        <h1 className='flex justify-center font-bold text-4xl align-text-top m-10'>Contact Form</h1>
        <div className='flex flex-col justify-center items-center'>
            <form onSubmit={handleSubmit} 
                className='flex flex-col border-2 border-black rounded-lg p-4  bg-gray-100 shadow-lg'
            >
                <label className='flex justify-center text-xl font-bold' > Add Contact Info</label>
                
              <input className='input' type="text" value={contact.name} onChange={(e) => setContact({...contact, name: e.target.value})} placeholder="Name" required />
              <input className='input' type="email" value={contact.email} onChange={(e) => setContact({...contact, email: e.target.value})} placeholder="Email" required/>
              <input className='input' type="tel" value={contact.phone} onChange={(e) => setContact({...contact, phone: e.target.value})} placeholder="Phone" required/>
              <button  
                className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
                type="submit">
                    Submit
                </button>
            </form>
        </div>
        <div className='grid grid-cols-4 mt-10'>
           {
            res?.map((card)=> (
                Card(card.name, card.email, card.phone)
            ))
           } 
        </div>
    </div>
     );
   };


export default ContactForm;
