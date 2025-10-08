import React, { useState } from 'react';
import supabase from '../config/supabaseClient';
import { useNavigate } from 'react-router-dom';

const CreateSmoothie: React.FC = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [method, setMethod] = useState('');
    const [rating, setRating] = useState('');
    const [formError, setFormError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !method || !rating) {
            setFormError('Please fill in all the fields correctly');
            return;
        }
        console.log(title, method, rating);

        const { data,error } = await supabase
            .from('smoothies')
            .insert([{ title, method, rating: Number(rating) }])
            .select();
            
        if (error) {
            setFormError('Failed to create smoothie');
            return;
        }
        if (data) {
            console.log(data);
            setTitle('');
            setMethod('');
            setRating('');
            setFormError(null);
            navigate('/smoothies/');
        }
    }

    return (
        <div>
            <h1>Create</h1>
            <p>Welcome to the Create page. Add your content here.</p>
            <form onSubmit={handleSubmit}>
                <label htmlFor='title'>Title:</label>
                <input type='text' id='title' name='title' 
                    value={title} onChange={(e) => setTitle(e.target.value)} />
                <label htmlFor='method'>Method:</label>
                <textarea id='method' name='method' 
                    value={method} onChange={(e) => setMethod(e.target.value)}></textarea>
                <label htmlFor='rating'>Rating:</label>
                <input type='number' id='rating' name='rating' 
                    value={rating} onChange={(e) => setRating(e.target.value)} />
                <button type='submit' >Submit</button>
                {formError && <p className='error'>{formError}</p>}
            </form>
        </div>
    );
};

export default CreateSmoothie;