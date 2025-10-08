import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import supabase from '../config/supabaseClient';

const UpdateSmoothie: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [method, setMethod] = useState('');
    const [rating, setRating] = useState('');
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSmoothie = async () => {
            const { data, error } = await supabase.from('smoothies').select().eq('id', id).single();
            if (error) {
                console.log(error);
                setFormError('Could not fetch the smoothie');
                return;
            }
            if (data) {
                setTitle(data.title);
                setMethod(data.method);
                setRating(data.rating);
            }
        }
        fetchSmoothie();
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !method || !rating) {
            setFormError('Please fill in all the fields correctly');
            return;
        }
        const { data, error } = await supabase.from('smoothies').update({
            title,
            method,
            rating: Number(rating)
        }).eq('id', id).select();
        if (error) {
            console.log(error);
            setFormError('Could not update the smoothie');
            return;
        }
        if (data) {
            console.log(data);
            setFormError(null);
            navigate('/smoothies');
        }
    }
    
    return (
        <div>
            <h1>Update Smoothie: id: {id}</h1>
            <p>This is the Update component.</p>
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
                <button type='submit' >Update the Smoothie!</button>
                {formError && <p className='error'>{formError}</p>}
            </form>
            <p>Go back to <Link to='/smoothies'>Home</Link></p>
        </div>
    );
};

export default UpdateSmoothie;