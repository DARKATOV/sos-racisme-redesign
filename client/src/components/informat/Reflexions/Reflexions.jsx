import React from 'react';
import './Reflexions.css';
import { useState } from 'react';
import {useTransition, animated} from '@react-spring/web'

const Reflexions = () => {
    const [items, SetItems]= useState([]);
    const transition = useTransition(items, {
        from:{x: -100, y: 800, opacity: 0},
        enter: item => async (next) => (
           await next({ y: item.y, opacity: 1, delay: item.delay}),
           await next({x:0})
        ),
        leave:{x: 100, y: 800, opacity: 0},
    })
    return (
        <>
        <h1>Reflexions</h1>
        <div className="refe_app">
            <button onClick={()=>{
                SetItems(v => v.length ? [] : [
                    {y: -100, delay: 200},
                    {y: 0, delay:400},
                    {y: 100, delay:600},

                ]);
            }}>
            {items.length? 'un-mount': 'mount' }</button>
            <div className="refe_container">
                {transition((style, item)=>
                item ? <animated.div style={style} className="refe_item" /> : ''
                )}
            </div>
        </div>
        </>
    )
}

export default Reflexions;